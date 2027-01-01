import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { checkedDatabaseUrl } from "./preview-migrate.mjs";

/** The main branch's Vercel production build may apply migrations only when
 * the operator independently supplies and verifies the production endpoint.
 * Otherwise it merely verifies that every migration was already applied. */
export function productionMigrationPlan(env) {
    if (env.VERCEL !== "1" || env.VERCEL_ENV !== "production") return null;
    if (env.VERCEL_GIT_COMMIT_REF !== "main") {
        throw new Error("Nexus: production deployment must originate from main.");
    }
    let observedHost;
    try { observedHost = new URL(env.DATABASE_URL).hostname; }
    catch { throw new Error("Nexus: missing or invalid production DATABASE_URL."); }
    const expectedHost = env.NEXUS_PRODUCTION_MIGRATION_HOST?.trim();
    return {
        url: checkedDatabaseUrl(env.DATABASE_URL, expectedHost || observedHost),
        apply: Boolean(expectedHost)
    };
}

export function runProductionMigration(env = process.env, run = spawnSync) {
    const plan = productionMigrationPlan(env);
    if (!plan) return;
    function prisma(command) {
        const result = run("npx", ["--no-install", "prisma", "migrate", command], {
            env: { ...env, DATABASE_URL: plan.url }, stdio: "inherit"
        });
        if (result.error || result.status !== 0) {
            throw new Error("Nexus: production migration check failed; deployment stopped.");
        }
    }
    if (plan.apply) {
        console.log("Nexus: applying migrations to the explicitly approved production database.");
        prisma("deploy");
    } else {
        console.log("Nexus: production migration not authorized; checking migration history only.");
    }
    prisma("status");
    console.log("Nexus: production migration history verified successfully.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try { runProductionMigration(); }
    catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
