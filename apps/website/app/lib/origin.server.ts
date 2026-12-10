// Behind a TLS-terminating proxy, `request.url` is http.
export function getOrigin(request: Request): string {
  return new URL(process.env.DOMAIN_ROOT || request.url).origin;
}
