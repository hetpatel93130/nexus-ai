CREATE TABLE "EntitlementLock" ("id" TEXT PRIMARY KEY);
CREATE TABLE "TrialGrant" (
    "id" TEXT PRIMARY KEY,
    "messages" INTEGER NOT NULL DEFAULT 0 CHECK ("messages" >= 0),
    "images" INTEGER NOT NULL DEFAULT 0 CHECK ("images" >= 0)
);
CREATE TABLE "TrialAlias" (
    "key" TEXT PRIMARY KEY,
    "grantId" TEXT NOT NULL REFERENCES "TrialGrant"("id") ON DELETE CASCADE
);
CREATE INDEX "TrialAlias_grantId_idx" ON "TrialAlias"("grantId");
CREATE TABLE "TrialNetworkGrant" (
    "networkKey" TEXT NOT NULL,
    "grantId" TEXT NOT NULL REFERENCES "TrialGrant"("id") ON DELETE CASCADE,
    PRIMARY KEY ("networkKey","grantId")
);
CREATE INDEX "TrialNetworkGrant_grantId_idx" ON "TrialNetworkGrant"("grantId");
CREATE TABLE "ProSubscription" (
    "userId" TEXT PRIMARY KEY,
    "providerId" TEXT UNIQUE,
    "checkoutUrl" TEXT,
    "checkoutExpiresAt" TIMESTAMP(3),
    "periodStart" TIMESTAMP(3),
    "periodEnd" TIMESTAMP(3),
    "messages" INTEGER NOT NULL DEFAULT 0 CHECK ("messages" >= 0),
    "images" INTEGER NOT NULL DEFAULT 0 CHECK ("images" >= 0),
    "lastPaymentId" TEXT,
    "cancelAtEnd" BOOLEAN NOT NULL DEFAULT FALSE,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "ProPayment" (
    "id" TEXT PRIMARY KEY,
    "refunded" BOOLEAN NOT NULL DEFAULT FALSE
);
