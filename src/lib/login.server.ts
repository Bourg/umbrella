import { fetchAccessToken, newLogin } from '#/lib/soundcloud-auth.server.ts';
import { useAppSession } from '#/lib/session.server.ts';
import { redirect } from '@tanstack/router-core';
import { z } from 'zod';

export interface CompleteLoginOptions {
  state: string;
  code: string;
}

export async function isLoggedIn() {
  const accessToken = await useAccessToken();
  return accessToken != null;
}

export async function useAccessToken() {
  const session = await useAppSession();
  const {
    data: { login },
  } = session;

  if (login == null) {
    return null;
  }

  // TODO improve / add refresh token handling
  if (login.expiresAt <= new Date().getTime()) {
    await session.update({ login: undefined });
    return null;
  }

  return login.accessToken;
}

export async function initiateLogin() {
  const { authorizeUrl, codeVerifier, state } = newLogin();

  const session = await useAppSession();
  await session.update({ ongoingLogin: { codeVerifier, state } });

  throw redirect({ href: authorizeUrl });
}

const accessTokenBodyValidator = z.object({
  access_token: z.string(),
  token_type: z.enum(['Bearer']),
  expires_in: z.number(),
  refresh_token: z.string(),
});

export async function completeLogin({ state, code }: CompleteLoginOptions) {
  const session = await useAppSession();

  if (session.data.ongoingLogin == null) {
    throw new Error('No ongoing login found.');
  }

  if (session.data.ongoingLogin.state !== state) {
    throw new Error('Invalid ongoing login state.');
  }

  const accessTokenResponse = await fetchAccessToken({
    code,
    codeVerifier: session.data.ongoingLogin.codeVerifier,
  });
  if (!accessTokenResponse.ok) {
    throw new Error('Failed to fetch access token.');
  }

  // TODO verify access token and attach to session
  const accessTokenBodyRaw = await accessTokenResponse.json();
  const accessTokenBody = accessTokenBodyValidator.parse(accessTokenBodyRaw);

  const expiresAt = new Date().getTime() + accessTokenBody.expires_in * 1000;

  await session.update({
    ongoingLogin: undefined,
    login: {
      accessToken: accessTokenBody.access_token,
      refreshToken: accessTokenBody.refresh_token,
      expiresAt,
    },
  });
}
