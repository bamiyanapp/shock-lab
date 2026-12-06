import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { BuildUpdateNotifier } from "./BuildUpdateNotifier";

describe("BuildUpdateNotifier（issue #643）", () => {
  afterEach(() => {
    cleanup();
    document.head.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("新しいビルドがあると、更新のバナーを出す", async () => {
    document.head.innerHTML = '<script type="module" src="/shock-lab/assets/index-old.js"></script>';
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => '<script type="module" src="/shock-lab/assets/index-new.js"></script>',
      })
    );
    render(<BuildUpdateNotifier />);
    await waitFor(() => expect(screen.getByText("新しいバージョンがあります")).toBeInTheDocument());
    expect(screen.getByRole("button", { name: "更新する" })).toBeInTheDocument();
  });

  it("同じビルドなら、何も出さない", async () => {
    document.head.innerHTML = '<script type="module" src="/shock-lab/assets/index-same.js"></script>';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => '<script type="module" src="/shock-lab/assets/index-same.js"></script>',
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<BuildUpdateNotifier />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(screen.queryByText("新しいバージョンがあります")).not.toBeInTheDocument();
  });
});
