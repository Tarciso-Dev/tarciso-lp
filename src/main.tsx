import "@fontsource/dm-sans/400.css"
import "@fontsource/dm-sans/500.css"
import "@fontsource/dm-sans/600.css"
import "@fontsource/syne/500.css"
import "@fontsource/syne/600.css"
import "@fontsource/syne/700.css"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { LocaleProvider } from "./lib/locale.tsx"

const root = document.getElementById("root")!

createRoot(root).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>
)

requestAnimationFrame(() => {
  document.dispatchEvent(new Event("render-event"))
})
