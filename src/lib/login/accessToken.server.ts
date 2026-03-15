import { createServerOnlyFn } from '@tanstack/react-start';
import { settings } from '#/lib/login/settings.ts';
import { z } from 'zod';
import type { OAuthState } from '#/lib/session.server.ts';

const accessTokenBodyValidator = z.object({
  access_token: z.string(),
  token_type: z.enum(['Bearer']),
  expires_in: z.number(),
  refresh_token: z.string(),
});

export type GetOAuthOptions =
  | {
      code: string;
      codeVerifier: string;
    }
  | { refreshToken: string };

export const getOAuth = createServerOnlyFn(
  async (options: GetOAuthOptions): Promise<OAuthState | null> => {
    const accessTokenResponse = await fetchAccessToken(options);
    if (!accessTokenResponse.ok) {
      return null;
    }

    const accessTokenBodyRaw = await accessTokenResponse.json();
    const accessTokenBody = accessTokenBodyValidator.parse(accessTokenBodyRaw);
    const expiresAt = new Date().getTime() + accessTokenBody.expires_in * 1000;

    return {
      accessToken: accessTokenBody.access_token,
      refreshToken: accessTokenBody.refresh_token,
      expiresAt,
    };
  },
);

function fetchAccessToken(options: GetOAuthOptions) {
  const body = {
    client_id: settings.clientId,
    client_secret: settings.clientSecret,
    ...('code' in options
      ? {
          grant_type: 'authorization_code',
          redirect_uri: settings.redirectUri,
          code_verifier: options.codeVerifier,
          code: options.code,
        }
      : {
          grant_type: 'refresh_token',
          refresh_token: options.refreshToken,
        }),
  };

  return fetch(settings.tokenUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json; charset=utf8',
    },
    body: new URLSearchParams(body),
  });
}
