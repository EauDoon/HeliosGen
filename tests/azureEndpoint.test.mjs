import assert from "node:assert/strict";
import test from "node:test";
import { azureEndpoint } from "../lib/azureEndpoint.ts";

test("HTTPS endpoints preserve gateways, custom ports and the supported OpenAI suffix", () => {
  assert.equal(azureEndpoint(" https://fixture.invalid:8443/proxy/openai/ "), "https://fixture.invalid:8443/proxy");
  assert.equal(azureEndpoint("https://fixture.invalid/"), "https://fixture.invalid");
});

test("credentialed routes require an unambiguous HTTPS base", () => {
  for (const value of [undefined, "", "relative", "http://fixture.invalid", "https://example@fixture.invalid", "https://fixture.invalid/?view=1", "https://fixture.invalid/#settings"]) {
    assert.equal(azureEndpoint(value), null);
  }
});
