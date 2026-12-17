import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// WebフォントはCDNではなく@fontsourceで同梱する（issue #505）。太さは、CDN時代の
// 400・500・700をそのまま保つ。unicode-rangeで分割されているため、ブラウザは必要な
// サブセットだけを読み込む。
import '@fontsource/m-plus-rounded-1c/400.css'
import '@fontsource/m-plus-rounded-1c/500.css'
import '@fontsource/m-plus-rounded-1c/700.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './bootstrap-theme.css'
import './safe-area.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
