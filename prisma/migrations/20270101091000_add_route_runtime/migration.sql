CREATE TABLE "RouteRuntime" (
  "key" TEXT NOT NULL,
  "requests" INTEGER NOT NULL DEFAULT 0,
  "successes" INTEGER NOT NULL DEFAULT 0,
  "consecutiveFailures" INTEGER NOT NULL DEFAULT 0,
  "averageLatency" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "averageFirstToken" DOUBLE PRECISION,
  "cooldownUntil" TIMESTAMP(3),
  "probeId" TEXT,
  "probeUntil" TIMESTAMP(3),
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "RouteRuntime_pkey" PRIMARY KEY ("key")
);
CREATE INDEX "RouteRuntime_updatedAt_idx" ON "RouteRuntime"("updatedAt");
