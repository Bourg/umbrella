import { useAppSession } from '#/lib/session.server.ts';
import { createServerOnlyFn } from '@tanstack/react-start';

/**
 * Get the user's current access token.
 * Refresh the access token if needed.
 * If there is no access token or the access token could not be refreshed, null
 */
export const useAccessToken = createServerOnlyFn(async () => {
  const session = await useAppSession();
  const {
    data: { login },
  } = session;

  if (login == null) {
    return null;
  }

  // TODO improve / add refresh token handling
  if (login.oauth.expiresAt <= new Date().getTime()) {
    await session.update({ login: undefined, ongoingLogin: undefined });
    return null;
  }

  return login.oauth.accessToken;
});
