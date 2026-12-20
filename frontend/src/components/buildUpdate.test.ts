import { afterEach, describe, expect, it, vi } from "vitest";
import { extractEntryScript, getRunningEntryScript, isNewBuildAvailable } from "./buildUpdate";

const html = (src: string) =>
  `<html><head><script type="module" crossorigin src="${src}"></script></head><body></body></html>`;

function setRunningScript(src: string) {
  document.head.innerHTML = `<script type="module" src="${src}"></script>`;
}

describe("新しいビルドの検知（issue #643）", () => {
  afterEach(() => {
    document.head.innerHTML = "";
  });

  it("HTMLから、エントリのスクリプトのsrcを取り出す。無ければnull", () => {
    expect(extractEntryScript(html("/shock-lab/assets/index-abc.js"))).toBe("/shock-lab/assets/index-abc.js");
    expect(extractEntryScript("<html></html>")).toBeNull();
  });

  it("属性の順序・引用符が違っても取り出し、エントリでないスクリプトは拾わない", () => {
    expect(extractEntryScript("<script src='/shock-lab/assets/index-abc.js' type='module'></script>")).toBe(
      "/shock-lab/assets/index-abc.js"
    );
    const withOther = '<script type="module" src="/other.js"></script>' + html("/shock-lab/assets/index-abc.js");
    expect(extractEntryScript(withOther)).toBe("/shock-lab/assets/index-abc.js");
    expect(extractEntryScript('<script type="module" src="/other.js"></script>')).toBeNull();
  });

  it("実行中のスクリプトが無い（開発時・テスト時）ときは、確認せずfalse", async () => {
    const fetcher = vi.fn();
    expect(getRunningEntryScript()).toBeNull();
    expect(await isNewBuildAvailable(fetcher as unknown as typeof fetch, "/shock-lab/")).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("最新のスクリプト名が違えば、新しいビルドがある", async () => {
    setRunningScript("/shock-lab/assets/index-old.js");
    const fetcher = vi.fn().mockResolvedValue({ ok: true, text: async () => html("/shock-lab/assets/index-new.js") });
    expect(await isNewBuildAvailable(fetcher as unknown as typeof fetch, "/shock-lab/")).toBe(true);
    expect(fetcher).toHaveBeenCalledWith(expect.stringMatching(/^\/shock-lab\/\?build-check=\d+$/), { cache: "no-store" });
  });

  it("同じなら、新しいビルドは無い", async () => {
    setRunningScript("/shock-lab/assets/index-same.js");
    const fetcher = vi.fn().mockResolvedValue({ ok: true, text: async () => html("/shock-lab/assets/index-same.js") });
    expect(await isNewBuildAvailable(fetcher as unknown as typeof fetch, "/shock-lab/")).toBe(false);
  });

  it("取得に失敗しても（オフライン・HTTPエラー）、falseで終わる", async () => {
    setRunningScript("/shock-lab/assets/index-old.js");
    const failing = vi.fn().mockRejectedValue(new Error("offline"));
    expect(await isNewBuildAvailable(failing as unknown as typeof fetch, "/shock-lab/")).toBe(false);
    const notOk = vi.fn().mockResolvedValue({ ok: false, text: async () => "" });
    expect(await isNewBuildAvailable(notOk as unknown as typeof fetch, "/shock-lab/")).toBe(false);
  });
});
