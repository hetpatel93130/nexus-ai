import assert from "node:assert/strict";
import test from "node:test";
import { productionMigrationPlan, runProductionMigration } from "../scripts/production-migrate.mjs";

const host = "ep-example-prod.c-2.ap-southeast-1.aws.neon.tech";
const pooled = host.replace(".c-2", "-pooler.c-2");
const env = {
    VERCEL: "1", VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "main",
    NEXUS_PRODUCTION_MIGRATION_HOST: pooled,
    DATABASE_URL: `postgresql://test:placeholder@${pooled}/neondb?sslmode=require&channel_binding=require`
};

test("production migration only runs for Vercel production builds originating from main", () => {
    assert.equal(productionMigrationPlan({ ...env, VERCEL_ENV: "preview" }), null);
    assert.equal(productionMigrationPlan({ ...env, VERCEL: undefined }), null);
    assert.throws(() => productionMigrationPlan({ ...env, VERCEL_GIT_COMMIT_REF: "backend-v2" }), /main/);
});

test("production rejects a mismatch between approved host and actual DATABASE_URL", () => {
    assert.throws(() => productionMigrationPlan({ ...env, DATABASE_URL: env.DATABASE_URL.replace("example-prod", "example-stage") }));
    assert.throws(() => productionMigrationPlan({ ...env, DATABASE_URL: env.DATABASE_URL + "&host=another.example" }));
    assert.equal(new URL(productionMigrationPlan(env).url).hostname, host);
});

test("explicit production host permits deploy then status; removing approval means status only", () => {
    const commands = [];
    const runner = (cmd, args, opts) => {
        assert.equal(cmd, "npx");
        assert.equal(new URL(opts.env.DATABASE_URL).hostname, host);
        commands.push(args.at(-1)); return { status: 0 };
    };
    runProductionMigration(env, runner);
    assert.deepEqual(commands, ["deploy", "status"]);
    commands.length = 0;
    runProductionMigration({ ...env, NEXUS_PRODUCTION_MIGRATION_HOST: undefined }, runner);
    assert.deepEqual(commands, ["status"]);
});

test("production build fails if deployment or migration status fails", () => {
    assert.throws(() => runProductionMigration(env, () => ({ status: 1 })), /deployment stopped/);
    assert.throws(() => runProductionMigration({ ...env, NEXUS_PRODUCTION_MIGRATION_HOST: undefined }, () => ({ status: 1 })), /deployment stopped/);
});
