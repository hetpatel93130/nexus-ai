// Execute project TypeScript with its installed compiler in Node 24, without Next or a database.
import { registerHooks } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root = new URL("../", import.meta.url);
registerHooks({
    resolve(specifier, context, next) {
        const base = specifier.startsWith("@/") ? new URL(specifier.slice(2), root)
            : specifier.startsWith(".") && context.parentURL ? new URL(specifier, context.parentURL) : null;
        if (base && !base.pathname.endsWith(".ts")) {
            for (const path of [base.href + ".ts", base.href + "/index.ts"]) {
                if (existsSync(fileURLToPath(path))) return next(path, context);
            }
        }
        return next(specifier, context);
    },
    load(url, context, next) {
        if (url.startsWith(root.href) && url.endsWith(".ts") && !url.includes("/node_modules/")) {
            const source = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
                compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
            }).outputText;
            return { format: "module", source, shortCircuit: true };
        }
        return next(url, context);
    },
});
