const BUCKET_MS = 5 * 60 * 1000;

/**
 * 新しいビルドの検知（issue #643）。
 * sw.jsは、通常のデプロイでは変わらないため、Service Workerの更新（controllerchange）では、
 * 新バージョンを検知できない。そこで、index.htmlが参照するハッシュ付きスクリプト名を比べる。
 * ハッシュは、内容が変わると変わるため、スクリプト名の違いは、新しいビルドを意味する。
 */

/** HTMLの文字列から、エントリのモジュールスクリプトのsrcを取り出す。無ければnull */
export function extractEntryScript(html: string): string | null {
  const match = /<script[^>]*type="module"[^>]*src="([^"]+)"/.exec(html);
  return match ? match[1] : null;
}

/** 実行中のページが読み込んだ、エントリのモジュールスクリプトのsrc。開発時・テスト時はnull */
export function getRunningEntryScript(doc: Document = document): string | null {
  const script = doc.querySelector('script[type="module"][src*="/assets/"]');
  return script?.getAttribute("src") ?? null;
}

/** サーバー上の最新のindex.htmlを取り、実行中のビルドと違うかを返す。確認できないときはfalse */
export async function isNewBuildAvailable(
  fetcher: typeof fetch = fetch,
  baseUrl: string = import.meta.env.BASE_URL
): Promise<boolean> {
  const running = getRunningEntryScript();
  if (!running) return false;
  try {
    // Service Workerは、同一オリジンのサブリソースをStale-While-Revalidateで返す。毎回URLを変えて、
    // 古いキャッシュが返らないようにする。5分ごとに1つに束ね、キャッシュの増えすぎを抑える。
    const bucket = Math.floor(Date.now() / BUCKET_MS);
    const response = await fetcher(`${baseUrl}?build-check=${bucket}`, { cache: "no-store" });
    if (!response.ok) return false;
    const latest = extractEntryScript(await response.text());
    return latest !== null && latest !== running;
  } catch {
    // オフライン等では確認できないだけで、致命的ではない
    return false;
  }
}
