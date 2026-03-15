import { useAppSession } from '#/lib/session.server.ts';
import { redirect } from '@tanstack/router-core';
import { createServerOnlyFn } from '@tanstack/react-start';
import { settings } from '#/lib/login/settings.ts';
import { hash, randomBytes } from 'node:crypto';

export async function initiateLogin() {
  const { authorizeUrl, codeVerifier, state } = generateNewLoginParams();

  const session = await useAppSession();
  await session.update({ ongoingLogin: { codeVerifier, state } });

  throw redirect({ href: authorizeUrl });
}

export const generateNewLoginParams = createServerOnlyFn(() => {
  const { codeChallenge, codeVerifier, state } = generateCodes();

  const params = new URLSearchParams({
    client_id: settings.clientId,
    redirect_uri: settings.redirectUri,
    response_type: 'code',
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    state: state,
  });

  const authorizeUrl = `${settings.authorizeUrl}?${params.toString()}`;

  return { authorizeUrl, codeVerifier, state };
});

function generateCodes() {
  const codeVerifier = generateCode();
  const codeChallenge = hash('sha256', codeVerifier, 'base64url');

  return { codeChallenge, codeVerifier, state: generateCode() };
}

function generateCode() {
  return randomBytes(settings.codeChallengeBytes).toString('hex');
}
