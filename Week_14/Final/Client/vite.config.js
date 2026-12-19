import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/WebD172/Final/" : "/",
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
}));
