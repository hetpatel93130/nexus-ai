import assert from "node:assert/strict";
import test from "node:test";
import { previewMigrationUrl, runPreviewMigration } from "../scripts/preview-migrate.mjs";

const host = "ep-example-staging.c-2.ap-southeast-1.aws.neon.tech";
const pooled = host.replace(".c-2", "-pooler.c-2");
const env = {
    VERCEL: "1", VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "backend-v2",
    NEXUS_PREVIEW_MIGRATION_HOST: pooled,
    DATABASE_URL: `postgresql://test:placeholder@${pooled}/neondb?sslmode=require&channel_binding=require`
};

test("preview migrations are opt-in and never run in production or other branches", () => {
    for (const overrides of [{ VERCEL: undefined }, { VERCEL_ENV: "production" },
        { VERCEL_GIT_COMMIT_REF: "main" }, { NEXUS_PREVIEW_MIGRATION_HOST: undefined }]) {
        assert.equal(previewMigrationUrl({ ...env, ...overrides }), null);
    }
});

test("approved preview pooler is converted to direct staging connection", () => {
    const url = new URL(previewMigrationUrl(env));
    assert.equal(url.hostname, host);
    assert.equal(url.searchParams.get("sslmode"), "require");
    assert.equal(url.pathname, "/neondb");
});

test("unexpected host, connection options, missing TLS or credentials fail closed", () => {
    for (const url of [
        env.DATABASE_URL.replace(pooled, "ep-other.c-2.ap-southeast-1.aws.neon.tech"),
        env.DATABASE_URL + "&host=another.example",
        env.DATABASE_URL.replace("sslmode=require", "sslmode=disable"),
        env.DATABASE_URL.replace("test:placeholder@", "")
    ]) assert.throws(() => previewMigrationUrl({ ...env, DATABASE_URL: url }));
});

test("migration command runs only with validated preview configuration and stops on failure", () => {
    let calls = 0;
    const runner = (cmd, args, opts) => {
        calls++;
        assert.equal(cmd, "npx");
        assert.deepEqual(args, ["--no-install", "prisma", "migrate", "deploy"]);
        assert.equal(new URL(opts.env.DATABASE_URL).hostname, host);
        return { status: 1 };
    };
    runPreviewMigration({ ...env, VERCEL_ENV: "production" }, runner);
    assert.equal(calls, 0);
    assert.throws(() => runPreviewMigration(env, runner), /migration failed/);
    assert.equal(calls, 1);
});
