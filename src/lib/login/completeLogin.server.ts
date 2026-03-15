import { useAppSession } from '#/lib/session.server.ts';
import { z } from 'zod';
import { createServerOnlyFn } from '@tanstack/react-start';
import { settings } from '#/lib/login/settings.ts';
import { getMe } from '#/soundcloud.server.ts';
import { ok } from '@oazapfts/runtime';
import { blankAsUndefined } from '#/lib/utils.ts';

export interface CompleteLoginOptions {
  state: string;
  code: string;
}

const accessTokenBodyValidator = z.object({
  access_token: z.string(),
  token_type: z.enum(['Bearer']),
  expires_in: z.number(),
  refresh_token: z.string(),
});

export const completeLogin = createServerOnlyFn(
  async ({ state, code }: CompleteLoginOptions) => {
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
    const oauth = {
      accessToken: accessTokenBody.access_token,
      refreshToken: accessTokenBody.refresh_token,
      expiresAt,
    };

    const me = await fetchMe(oauth.accessToken);

    await session.update({
      ongoingLogin: undefined,
      login: {
        oauth,
        profile: {
          username: blankAsUndefined(me.username),
          fullName: blankAsUndefined(me.full_name),
        },
      },
    });
  },
);

interface FetchAccessTokenOptions {
  code: string;
  codeVerifier: string;
}

function fetchAccessToken({ code, codeVerifier }: FetchAccessTokenOptions) {
  return fetch(settings.tokenUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json; charset=utf8',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: settings.clientId,
      client_secret: settings.clientSecret,
      redirect_uri: settings.redirectUri,
      code_verifier: codeVerifier,
      code,
    }),
  });
}

async function fetchMe(accessToken: string) {
  console.log('fetching me');
  const me = await ok(
    getMe({ headers: { Authorization: `Bearer ${accessToken}` } }),
  );
  console.log('me', { me });
  return me;
}
