import { afterEach, describe, expect, it, vi } from "vitest";
import { getOrigin } from "./origin.server";

const proxiedRequest = new Request("http://transi.example.com/orgs/acme");

describe("getOrigin", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns the DOMAIN_ROOT origin instead of the request one", () => {
    vi.stubEnv("DOMAIN_ROOT", "https://transi.example.com/");

    expect(getOrigin(proxiedRequest)).toBe("https://transi.example.com");
  });

  it("falls back to the request origin without DOMAIN_ROOT", () => {
    vi.stubEnv("DOMAIN_ROOT", "");

    expect(getOrigin(proxiedRequest)).toBe("http://transi.example.com");
  });
});
