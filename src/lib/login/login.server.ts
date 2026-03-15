import { useAppSession } from '#/lib/session.server.ts';
import { createServerOnlyFn } from '@tanstack/react-start';
import { refreshLogin } from '#/lib/login/refreshLogin.server.ts';

// Overlap refresh with the active token by 1 minute
const REFRESH_OVERLAP_MS = 60 * 1000;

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

  if (login.oauth.expiresAt - REFRESH_OVERLAP_MS <= new Date().getTime()) {
    console.log('refreshing access token');
    const updatedLogin = await refreshLogin();
    console.log('access token refreshed');
    return updatedLogin.oauth.accessToken;
  } else {
    console.log('access token still good');
    return login.oauth.accessToken;
  }
});
