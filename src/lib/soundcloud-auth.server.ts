import { z } from 'zod';
import { hash, randomBytes } from 'node:crypto';

const settings = z
  .object({
    authorizeUrl: z.string(),
    tokenUrl: z.string(),
    redirectUri: z.string(),
    clientId: z.string(),
    clientSecret: z.string(),
    codeChallengeBytes: z.number(),
  })
  .parse({
    authorizeUrl: process.env.SOUNDCLOUD_AUTHORIZE_URL,
    tokenUrl: process.env.SOUNDCLOUD_TOKEN_URL,
    redirectUri: process.env.SOUNDCLOUD_REDIRECT_URI,
    clientId: process.env.SOUNDCLOUD_CLIENT_ID,
    clientSecret: process.env.SOUNDCLOUD_CLIENT_SECRET,
    codeChallengeBytes: 32,
  });

export function newLogin() {
  const { codeChallenge, codeVerifier, state } = generateCodes();

  const params = new URLSearchParams();
  params.set('client_id', settings.clientId);
  params.set('redirect_uri', settings.redirectUri);
  params.set('response_type', 'code');
  params.set('code_challenge', codeChallenge);
  params.set('code_challenge_method', 'S256');
  params.set('state', state);

  const authorizeUrl = `${settings.authorizeUrl}?${params.toString()}`;

  return { authorizeUrl, codeVerifier, state };
}

export interface FetchAccessTokenOptions {
  code: string;
  codeVerifier: string;
}

export async function fetchAccessToken({
  code,
  codeVerifier,
}: FetchAccessTokenOptions) {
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

function generateCodes() {
  const codeVerifier = generateCode();
  const codeChallenge = hash('sha256', codeVerifier, 'base64url');

  return { codeChallenge, codeVerifier, state: generateCode() };
}

function generateCode() {
  return randomBytes(settings.codeChallengeBytes).toString('hex');
}
