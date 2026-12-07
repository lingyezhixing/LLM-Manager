import { describe, expect, it } from "vitest";
import { webuiUrl } from "./webui";

describe("webuiUrl", () => {
  it("引擎 WebUI 地址 = http + 127.0.0.1 + 模型端口", () => {
    expect(webuiUrl(8081)).toBe("http://127.0.0.1:8081");
  });
});