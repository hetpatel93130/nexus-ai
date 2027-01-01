CREATE TABLE "UsageBucket" (
    "id" TEXT NOT NULL,
    "requests" INTEGER NOT NULL DEFAULT 0,
    "tokenUnits" INTEGER NOT NULL DEFAULT 0,
    "images" INTEGER NOT NULL DEFAULT 0,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "UsageBucket_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "UsageBucket_nonnegative" CHECK ("requests" >= 0 AND "tokenUnits" >= 0 AND "images" >= 0)
);
CREATE INDEX "UsageBucket_expiresAt_idx" ON "UsageBucket"("expiresAt");
CREATE TABLE "UsageLease" (
    "id" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "UsageLease_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "UsageLease_subject_expiresAt_idx" ON "UsageLease"("subject", "expiresAt");
CREATE INDEX "UsageLease_expiresAt_idx" ON "UsageLease"("expiresAt");
