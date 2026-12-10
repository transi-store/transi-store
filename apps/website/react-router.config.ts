import type { Config } from "@react-router/dev/config";

// Behind a TLS-terminating proxy, `request.url` is http but `Origin` is https.
const allowedActionOrigins = process.env.DOMAIN_ROOT
  ? [new URL(process.env.DOMAIN_ROOT).host]
  : undefined;

export default {
  ssr: true,
  future: {
    v8_middleware: true,
  },
  allowedActionOrigins,
} satisfies Config;
