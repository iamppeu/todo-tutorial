import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { configDefaults, defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    // Claude 세션의 worktree 복사본(.claude/worktrees)에 있는 테스트는 돌리지 않는다
    exclude: [...configDefaults.exclude, ".claude/**"],
  },
})
