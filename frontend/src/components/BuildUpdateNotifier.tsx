import { useEffect, useState } from "react";
import { isNewBuildAvailable } from "./buildUpdate";

const CHECK_INTERVAL_MS = 5 * 60 * 1000;

/**
 * 新しいビルドが公開されたら、再読み込みを促すバナーを出す（issue #643）。
 * フォアグラウンドへ戻ったときと、5分おきに確認する。走行中の入力を妨げないよう、自動の再読み込みはしない。
 */
export function BuildUpdateNotifier() {
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const check = () => {
      if (document.visibilityState !== "visible") return;
      void isNewBuildAvailable().then((found) => {
        if (found && !cancelled) setUpdateAvailable(true);
      });
    };
    document.addEventListener("visibilitychange", check);
    const intervalId = setInterval(check, CHECK_INTERVAL_MS);
    check();
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", check);
      clearInterval(intervalId);
    };
  }, []);

  if (!updateAvailable) return null;

  return (
    <div
      className="position-fixed bottom-0 start-50 translate-middle-x"
      // ホームインジケータに重ならないよう、下余白へセーフエリアを足す（shock-lab#699）。
      // Bootstrapのmb-3は!importantのため、インラインstyleで置き換える
      style={{ zIndex: 1080, marginBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      <div className="alert alert-info d-flex align-items-center gap-2 shadow mb-0" role="alert">
        <span>新しいバージョンがあります</span>
        <button type="button" className="btn btn-sm btn-primary" onClick={() => window.location.reload()}>
          更新する
        </button>
      </div>
    </div>
  );
}
