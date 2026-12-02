import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

function optimizeCriticalPath(): Plugin {
  return {
    name: "optimize-critical-path",
    apply: "build",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;

        let updatedHtml = html;
        const preloads: string[] = [];

        const fontAsset = Object.values(bundle).find(
          (item) =>
            item.type === "asset" &&
            item.fileName.startsWith("assets/space-grotesk-latin-wght-normal") &&
            item.fileName.endsWith(".woff2"),
        );
        if (fontAsset) {
          preloads.push(
            `<link rel="preload" href="/${fontAsset.fileName}" as="font" type="font/woff2" crossorigin />`,
          );
        }

        const fone1x = Object.values(bundle).find(
          (item) =>
            item.type === "asset" &&
            item.fileName.startsWith("assets/fonebluetooth-1x-") &&
            item.fileName.endsWith(".webp"),
        );
        const fone2x = Object.values(bundle).find(
          (item) =>
            item.type === "asset" &&
            item.fileName.startsWith("assets/fonebluetooth-2x-") &&
            item.fileName.endsWith(".webp"),
        );
        const foneOrig = Object.values(bundle).find(
          (item) =>
            item.type === "asset" &&
            /^assets\/fonebluetooth-[^/]+\.webp$/.test(item.fileName) &&
            !item.fileName.includes("-1x-") &&
            !item.fileName.includes("-2x-"),
        );

        if (fone1x && fone2x && foneOrig) {
          preloads.push(
            `<link rel="preload" as="image" type="image/webp" href="/${fone1x.fileName}" imagesrcset="/${fone1x.fileName} 121w, /${fone2x.fileName} 242w, /${foneOrig.fileName} 375w" imagesizes="(max-width: 639px) 121px, 188px" fetchpriority="high" />`,
          );
        }

        const inlineStyles: string[] = [];
        for (const [key, item] of Object.entries(bundle)) {
          if (item.type !== "asset" || !item.fileName.endsWith(".css")) continue;
          const escapedFile = item.fileName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const linkPattern = new RegExp(
            `<link\\s+[^>]*rel=["']stylesheet["'][^>]*href=["']/${escapedFile}["'][^>]*>\\s*`,
          );
          if (linkPattern.test(updatedHtml)) {
            const cssText =
              typeof item.source === "string"
                ? item.source
                : new TextDecoder().decode(item.source);
            updatedHtml = updatedHtml.replace(linkPattern, "");
            inlineStyles.push(`<style>${cssText}</style>`);
            delete bundle[key];
          }
        }

        const headInjection = [...preloads, ...inlineStyles].join("\n    ");
        if (headInjection) {
          updatedHtml = updatedHtml.replace(
            "</head>",
            `    ${headInjection}\n  </head>`,
          );
        }

        return updatedHtml;
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), optimizeCriticalPath()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
            {
              name: "ui-vendor",
              test: /node_modules[\\/](@base-ui|embla-carousel|lucide-react|@remixicon)[\\/]/,
            },
          ],
        },
      },
    },
  },
});
