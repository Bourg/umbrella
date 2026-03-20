-- CreateTable
CREATE TABLE "User" (
    "urn" TEXT NOT NULL,
    "encryptedAccessToken" TEXT NOT NULL,
    "accessTokenIv" TEXT NOT NULL,
    "accessTokenExpiresAt" TIMESTAMPTZ NOT NULL,
    "encryptedRefreshToken" TEXT NOT NULL,
    "refreshTokenIv" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("urn")
);
