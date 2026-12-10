import { DEFAULT_DOMAIN_ROOT } from "@transi-store/common";
import type { Route } from "./+types/robots[.txt]";

export function loader({ request }: Route.LoaderArgs) {
  const isProductionDomain =
    new URL(request.url).host === new URL(DEFAULT_DOMAIN_ROOT).host;

  const robotsTxt = isProductionDomain
    ? "User-agent: *\nAllow: /\n"
    : "User-agent: *\nDisallow: /\n";

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
