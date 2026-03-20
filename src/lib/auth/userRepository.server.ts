import { prisma } from '#/db.ts';
import type { FetchedTokens } from '#/lib/auth/fetchTokens.server.ts';
import { z } from 'zod';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import type { Encoding } from 'node:crypto';
import type { UserCreateInput } from '#/generated/prisma/models/User.ts';

export interface User {
  urn: string;
  accessToken: string;
  accessTokenExpiresAt: Date;
  refreshToken: string;
}

const config = z
  .object({
    key: z.string(),
  })
  .parse({
    key: process.env.CRYPTO_KEY,
  });

const constants = {
  algorithm: 'aes-256-cbc',
  ivBytes: 16,
  ivEncoding: 'hex',
  inputEncoding: 'utf8' satisfies Encoding,
  outputEncoding: 'hex' satisfies Encoding,
} as const;

export async function findUser(urn: string): Promise<User | null> {
  const user = await prisma.user.findUnique({ where: { urn } });
  if (user == null) {
    return null;
  }

  const accessToken = decrypt(user.encryptedAccessToken, user.accessTokenIv);
  const refreshToken = decrypt(user.encryptedRefreshToken, user.refreshTokenIv);

  return {
    urn,
    accessToken,
    accessTokenExpiresAt: user.accessTokenExpiresAt,
    refreshToken,
  };
}

export async function upsertUser(
  urn: string,
  { accessToken, expiresIn, refreshToken }: FetchedTokens,
): Promise<User> {
  const { iv: accessTokenIv, encrypted: encryptedAccessToken } =
    encrypt(accessToken);

  const { iv: refreshTokenIv, encrypted: encryptedRefreshToken } =
    encrypt(refreshToken);

  const accessTokenExpiresAt = expiresAt(expiresIn);

  const payload = {
    urn,
    encryptedAccessToken,
    accessTokenIv,
    accessTokenExpiresAt,
    encryptedRefreshToken,
    refreshTokenIv,
  } satisfies UserCreateInput;

  await prisma.user.upsert({
    create: payload,
    update: payload,
    where: {
      urn,
    },
  });

  return {
    urn,
    accessToken,
    accessTokenExpiresAt: expiresAt(expiresIn),
    refreshToken,
  };
}

function expiresAt(expiresIn: number) {
  const value = new Date();
  value.setSeconds(value.getSeconds() + expiresIn);
  return value;
}

function encrypt(data: string) {
  const iv = randomBytes(constants.ivBytes);
  const cipher = createCipheriv(constants.algorithm, config.key, iv);

  let encrypted = cipher.update(
    data,
    constants.inputEncoding,
    constants.outputEncoding,
  );
  encrypted += cipher.final(constants.outputEncoding);

  return { iv: iv.toString(constants.ivEncoding), encrypted };
}

function decrypt(data: string, iv: string) {
  const decipher = createDecipheriv(
    constants.algorithm,
    config.key,
    Buffer.from(iv, constants.ivEncoding),
  );
  let decrypted = decipher.update(
    data,
    constants.outputEncoding,
    constants.inputEncoding,
  );
  decrypted += decipher.final();
  return decrypted;
}
