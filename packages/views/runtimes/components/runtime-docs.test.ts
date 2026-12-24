import { describe, expect, it } from "vitest";
import { customRuntimeDocsHref, daemonRuntimesDocsHref } from "./runtime-docs";

describe("runtime docs links", () => {
  it("points runtime guides at the local home instead of external docs", () => {
    expect(daemonRuntimesDocsHref("en")).toBe("/");
    expect(daemonRuntimesDocsHref("zh-Hans")).toBe("/");
    expect(customRuntimeDocsHref("zh-Hans")).toBe("/");
    expect(customRuntimeDocsHref("en")).toBe("/");
  });
});
