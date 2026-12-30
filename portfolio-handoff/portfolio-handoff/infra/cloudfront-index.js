// CloudFront Function (viewer request).
// /en/ -> /en/index.html    /en -> redirige a /en/
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
    return request;
  }
  var last = uri.substring(uri.lastIndexOf('/') + 1);
  if (last.indexOf('.') === -1) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: '/' + uri.replace(/^\/+/, '') + '/' } }
    };
  }
  return request;
}
