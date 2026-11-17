-- CreateTable
CREATE TABLE "LoginFail" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LoginFail_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LoginFail_key_at_idx" ON "LoginFail"("key", "at");

