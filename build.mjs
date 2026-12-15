import swc from "@swc/core";
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname);
const at = p => path.join(here, p);
const adapter = {
    name: "adapter",
    setup(b) {
        b.onResolve({ filter: /^(@core|@lib|@metro|@ui)(\/|$)/ }, a => ({
            path: a.path === "@ui/insets" ? at("src/ui/insets.ts") : a.path === "@lib/utils/externalLinks" ? at("src/utils/externalLinks.ts") : at("shims/libs.js"),
            sideEffects: false,
        }));
        b.onResolve({ filter: /^\.\.?\/api$/ }, () => ({ path: at("shims/api.js") }));
        b.onResolve({ filter: /^react$/ }, () => ({ path: at("shims/react.js") }));
        b.onResolve({ filter: /^react-native$/ }, () => ({ path: at("shims/react-native.js") }));
        b.onResolve({ filter: /^react\/jsx-runtime$/ }, () => ({ path: at("shims/jsx.js") }));
    },
};
await build({
    entryPoints: [at("src/index.tsx")], outfile: at("index.js"), bundle: true, format: "iife", globalName: "customProfile",
    jsx: "automatic", target: "es2020", plugins: [adapter], legalComments: "inline",
});
// The phone's engine (Hermes) can't evaluate classes or async arrows, so those are rewritten, as Sycord's own build does
const { code: lowered } = await swc.transform(readFileSync(at("index.js"), "utf8"), {
    isModule: false,
    env: { targets: "fully supports es6", include: ["transform-block-scoping", "transform-classes", "transform-async-to-generator", "transform-async-generator-functions"] },
});
// The app evaluates the file as an expression
const code = `(()=>{${lowered}\nreturn customProfile;})()`;
writeFileSync(at("index.js"), code);
const manifest = JSON.parse(readFileSync(at("manifest.json"), "utf8"));
manifest.hash = createHash("sha256").update(code).digest("hex");
writeFileSync(at("manifest.json"), JSON.stringify(manifest, null, 4) + "\n");
console.log("Built index.js", code.length);
