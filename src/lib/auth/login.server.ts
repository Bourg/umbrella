import { useAppSession } from '#/lib/session.server.ts';
import { createServerOnlyFn } from '@tanstack/react-start';
import { findUser, upsertUser } from '#/lib/auth/userRepository.server.ts';
import { fetchTokens } from '#/lib/auth/fetchTokens.server.ts';

// Overlap refresh with the active token by 1 minute
const REFRESH_OVERLAP_MS = 60 * 1000;

/**
 * Get the user's current access token.
 * Refresh the access token if needed.
 * If there is no access token or the access token could not be refreshed, null
 */
// TODO consider using a request-scoped cache for the access/refresh token
export const obtainCurrentUserAccessToken = createServerOnlyFn(async () => {
  const session = await useAppSession();
  const {
    data: { login },
  } = session;

  if (login == null) {
    return null;
  }

  const user = await findUser(login.urn);
  if (user == null) {
    return null;
  }

  if (
    user.accessTokenExpiresAt.getTime() - REFRESH_OVERLAP_MS <=
    new Date().getTime()
  ) {
    const newTokens = await fetchTokens({ refreshToken: user.refreshToken });
    if (newTokens == null) {
      return null;
    }

    await upsertUser(login.urn, newTokens);

    return newTokens.accessToken;
  } else {
    console.log('access token still good');
    return user.accessToken;
  }
});
