<?php
/*
  Read-only MCP server for roofingsystems.co (Streamable HTTP transport, JSON responses, no
  sessions, no authentication). Served at https://www.roofingsystems.co/mcp (rewritten here
  by .htaccess). It only reads files the build already publishes: api/mcp-pages.json, the
  Markdown copy of each page and llms.txt. It stores nothing and calls nothing else.

  Tools: search_pages, get_page, get_company_facts.
  Resources: llms.txt, llms-full.txt and every page's Markdown copy.
*/

const SERVER_NAME = 'roofingsystems-co';
const SERVER_TITLE = 'Roofing Systems Co.';
const SERVER_VERSION = '1.0.0';
const SITE = 'https://www.roofingsystems.co';
const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method === 'GET') {
  // No server-initiated stream: this server only answers POSTed JSON-RPC requests.
  http_response_code(405);
  header('Allow: POST');
  header('Content-Type: application/json');
  echo json_encode(['error' => 'This MCP endpoint accepts JSON-RPC over HTTP POST. Server card: ' . SITE . '/.well-known/mcp/server-card.json']);
  exit;
}
if ($method !== 'POST') { http_response_code(405); header('Allow: POST'); exit; }

$root = rtrim($_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__), '/');

function pages_index($root) {
  static $idx = null;
  if ($idx === null) {
    $raw = @file_get_contents($root . '/api/mcp-pages.json');
    $json = $raw ? json_decode($raw, true) : null;
    $idx = is_array($json) && isset($json['pages']) ? $json['pages'] : [];
  }
  return $idx;
}

function find_page($root, $pathOrUrl) {
  $p = trim((string)$pathOrUrl);
  if (stripos($p, SITE) === 0) $p = substr($p, strlen(SITE));
  $p = '/' . trim(parse_url($p, PHP_URL_PATH) ?? '', '/');
  foreach (pages_index($root) as $page) if ($page['path'] === $p) return $page;
  return null;
}

function read_markdown($root, $page) {
  // Only files listed in the build index are ever read.
  $f = realpath($root . $page['markdown']);
  if ($f === false || strpos($f, realpath($root) . '/') !== 0 || substr($f, -3) !== '.md') return null;
  return file_get_contents($f);
}

function text_result($text, $isError = false) {
  return ['content' => [['type' => 'text', 'text' => $text]], 'isError' => $isError];
}

function tools_list() {
  return [
    [
      'name' => 'search_pages',
      'title' => 'Search roofingsystems.co',
      'description' => 'Search the pages of roofingsystems.co (roofing marketing services, case studies, guides, cost data) by keyword. Returns matching pages with URL, title and description.',
      'inputSchema' => [
        'type' => 'object',
        'properties' => [
          'query' => ['type' => 'string', 'description' => 'Words to search for, e.g. "cost per lead" or "facebook ads"'],
          'limit' => ['type' => 'integer', 'description' => 'Maximum results (1 to 20, default 8)', 'minimum' => 1, 'maximum' => 20],
        ],
        'required' => ['query'],
      ],
      'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
    [
      'name' => 'get_page',
      'title' => 'Read a page as Markdown',
      'description' => 'Return the full content of one roofingsystems.co page as Markdown. Pass a path such as "/roofing-lead-cost-report-2026" or a full URL on the site.',
      'inputSchema' => [
        'type' => 'object',
        'properties' => ['path' => ['type' => 'string', 'description' => 'Page path or full URL on www.roofingsystems.co']],
        'required' => ['path'],
      ],
      'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
    [
      'name' => 'get_company_facts',
      'title' => 'Roofing Systems Co. facts',
      'description' => 'Return the site summary (llms.txt): what Roofing Systems Co. does, services with URLs, published results and contact details.',
      'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
      'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
  ];
}

function call_tool($root, $name, $args) {
  if ($name === 'search_pages') {
    $q = strtolower(trim((string)($args['query'] ?? '')));
    if ($q === '') return text_result('Provide a query.', true);
    $limit = max(1, min(20, (int)($args['limit'] ?? 8)));
    $words = array_values(array_filter(preg_split('/\s+/', $q), function ($w) { return strlen($w) > 1; }));
    $hits = [];
    foreach (pages_index($root) as $page) {
      $hay = strtolower($page['title'] . ' ' . $page['description'] . ' ' . $page['path']);
      $score = 0;
      foreach ($words as $w) if (strpos($hay, $w) !== false) $score += strpos(strtolower($page['title']), $w) !== false ? 3 : 1;
      if (strpos($hay, $q) !== false) $score += 5;
      if ($score > 0) $hits[] = [$score, $page];
    }
    usort($hits, function ($a, $b) { return $b[0] <=> $a[0]; });
    $hits = array_slice($hits, 0, $limit);
    if (!$hits) return text_result('No pages matched "' . $q . '". Try broader words, or call get_company_facts for the site overview.');
    $lines = [];
    foreach ($hits as $h) $lines[] = '- ' . $h[1]['title'] . "\n  " . $h[1]['url'] . "\n  " . $h[1]['description'];
    return text_result("Pages on roofingsystems.co matching \"$q\":\n\n" . implode("\n", $lines) . "\n\nUse get_page with a URL to read one.");
  }
  if ($name === 'get_page') {
    $page = find_page($root, $args['path'] ?? '');
    if (!$page) return text_result('No page found at that path. Use search_pages to find one.', true);
    $md = read_markdown($root, $page);
    return $md === null ? text_result('That page could not be read.', true) : text_result($md);
  }
  if ($name === 'get_company_facts') {
    $txt = @file_get_contents($root . '/llms.txt');
    return $txt ? text_result($txt) : text_result('Site summary unavailable.', true);
  }
  return null;
}

function resources_list($root) {
  $out = [
    ['uri' => SITE . '/llms.txt', 'name' => 'llms.txt', 'title' => 'Site summary for AI tools', 'mimeType' => 'text/plain'],
    ['uri' => SITE . '/llms-full.txt', 'name' => 'llms-full.txt', 'title' => 'Full text of key pages', 'mimeType' => 'text/plain'],
  ];
  foreach (pages_index($root) as $page) {
    $out[] = ['uri' => SITE . $page['markdown'], 'name' => ltrim($page['markdown'], '/'), 'title' => $page['title'], 'description' => $page['description'], 'mimeType' => 'text/markdown'];
  }
  return $out;
}

function read_resource($root, $uri) {
  if ($uri === SITE . '/llms.txt' || $uri === SITE . '/llms-full.txt') {
    $txt = @file_get_contents($root . substr($uri, strlen(SITE)));
    return $txt === false ? null : [['uri' => $uri, 'mimeType' => 'text/plain', 'text' => $txt]];
  }
  foreach (pages_index($root) as $page) {
    if (SITE . $page['markdown'] === $uri) {
      $md = read_markdown($root, $page);
      return $md === null ? null : [['uri' => $uri, 'mimeType' => 'text/markdown', 'text' => $md]];
    }
  }
  return null;
}

function rpc_error($id, $code, $message) {
  return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function handle($root, $msg) {
  if (!is_array($msg) || ($msg['jsonrpc'] ?? '') !== '2.0' || !isset($msg['method'])) {
    return rpc_error($msg['id'] ?? null, -32600, 'Invalid request');
  }
  $isNotification = !array_key_exists('id', $msg);
  $id = $msg['id'] ?? null;
  $params = is_array($msg['params'] ?? null) ? $msg['params'] : [];
  if ($isNotification) return null;

  switch ($msg['method']) {
    case 'initialize':
      $asked = (string)($params['protocolVersion'] ?? '');
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => [
        'protocolVersion' => in_array($asked, PROTOCOL_VERSIONS, true) ? $asked : PROTOCOL_VERSIONS[0],
        'capabilities' => ['tools' => ['listChanged' => false], 'resources' => ['subscribe' => false, 'listChanged' => false]],
        'serverInfo' => ['name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => SERVER_VERSION, 'websiteUrl' => SITE],
        'instructions' => 'Read-only access to roofingsystems.co, the website of Roofing Systems Co., a roofing marketing agency for US roofing companies doing $1M+ a year. Use search_pages to find pages, get_page to read one as Markdown, and get_company_facts for the overview. Every figure on the site comes from a published case study.',
      ]];
    case 'ping':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()];
    case 'tools/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => tools_list()]];
    case 'tools/call':
      $res = call_tool($root, (string)($params['name'] ?? ''), is_array($params['arguments'] ?? null) ? $params['arguments'] : []);
      return $res === null ? rpc_error($id, -32602, 'Unknown tool') : ['jsonrpc' => '2.0', 'id' => $id, 'result' => $res];
    case 'resources/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['resources' => resources_list($root)]];
    case 'resources/templates/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['resourceTemplates' => []]];
    case 'resources/read':
      $contents = read_resource($root, (string)($params['uri'] ?? ''));
      return $contents === null ? rpc_error($id, -32002, 'Resource not found') : ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['contents' => $contents]];
    case 'prompts/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['prompts' => []]];
    default:
      return rpc_error($id, -32601, 'Method not found');
  }
}

$body = json_decode(file_get_contents('php://input'), true);
header('Content-Type: application/json');
if ($body === null) { http_response_code(400); echo json_encode(rpc_error(null, -32700, 'Parse error')); exit; }

if (is_array($body) && array_keys($body) === range(0, count($body) - 1)) {
  $out = [];
  foreach ($body as $m) { $r = handle($root, $m); if ($r !== null) $out[] = $r; }
  if (!$out) { http_response_code(202); exit; }
  echo json_encode($out, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}
$r = handle($root, $body);
if ($r === null) { http_response_code(202); exit; }
echo json_encode($r, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
