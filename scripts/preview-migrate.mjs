import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

// Explicitly opt in on the backend-v2 Preview environment only. This is
// intentionally not a production migration mechanism.
export function previewMigrationUrl(env) {
    if (env.VERCEL !== "1" || env.VERCEL_ENV !== "preview" ||
        env.VERCEL_GIT_COMMIT_REF !== "backend-v2" || !env.NEXUS_PREVIEW_MIGRATION_HOST) return null;
    return checkedDatabaseUrl(env.DATABASE_URL, env.NEXUS_PREVIEW_MIGRATION_HOST);
}

export function normalizeNeonHost(host) {
    return host.trim().toLowerCase().replace(/-pooler(?=\.)/, "");
}

export function checkedDatabaseUrl(databaseUrl, expectedHost) {
    const allowed = normalizeNeonHost(expectedHost);
    if (!/^ep-[a-z0-9-]+\.[a-z0-9.-]+\.neon\.tech$/.test(allowed)) {
        throw new Error("Invalid approved database hostname; no migration attempted.");
    }
    let url;
    try { url = new URL(databaseUrl); }
    catch { throw new Error("Missing or invalid DATABASE_URL; no migration attempted."); }
    if (!["postgresql:", "postgres:"].includes(url.protocol) || normalizeNeonHost(url.hostname) !== allowed ||
        !url.username || !url.password || !url.pathname.slice(1) || (url.port && url.port !== "5432")) {
        throw new Error("Database does not match the approved hostname; no migration attempted.");
    }
    // Prevent connection-string options from overriding the checked host.
    for (const key of url.searchParams.keys()) {
        if (!["sslmode", "channel_binding", "schema", "connect_timeout", "application_name"].includes(key)) {
            throw new Error("Unexpected database connection option; no migration attempted.");
        }
    }
    if (!["require", "verify-ca", "verify-full"].includes(url.searchParams.get("sslmode"))) {
        throw new Error("Database TLS is required; no migration attempted.");
    }
    url.hostname = allowed;
    return url.toString();
}

export function runPreviewMigration(env = process.env, run = spawnSync) {
    const url = previewMigrationUrl(env);
    if (!url) {
        console.log("Nexus: staging migrations not enabled for this build.");
        return;
    }
    console.log("Nexus: applying Prisma migrations to the approved staging database.");
    const result = run("npx", ["--no-install", "prisma", "migrate", "deploy"], {
        env: { ...env, DATABASE_URL: url }, stdio: "inherit"
    });
    if (result.error || result.status !== 0) {
        throw new Error("Nexus: staging migration failed; deployment stopped.");
    }
    console.log("Nexus: staging migrations completed successfully.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try { runPreviewMigration(); }
    catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
