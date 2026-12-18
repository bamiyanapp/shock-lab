// Content Security Policy（issue #699）。GitHub Pagesの静的配信では
// レスポンスヘッダーを付けられないため、ビルド時にmetaタグで注入する
// （vite.config.tsのプラグイン。開発サーバーではHMRのインライン
// スクリプトを塞がないよう注入しない）。
// 外部ドメインへの読み込みは無い（フォントも@fontsourceで同梱、issue #505）
// ため、原則として同一オリジンのみを許可する。
// style-srcの'unsafe-inline'はReactのstyle属性（style={{...}}）のため。
// スタイル属性だけを緩めるstyle-src-attrはmetaタグでも有効だが、
// ブラウザ差異を避けてstyle-src側で許可する。
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
