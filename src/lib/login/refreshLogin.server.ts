import { createServerOnlyFn } from '@tanstack/react-start';
import { useAppSession } from '#/lib/session.server.ts';
import type { Login } from '#/lib/session.server.ts';
import { resetLoginAndGoHomeFn } from '#/lib/login/login.functions.ts';
import { getOAuth } from '#/lib/login/accessToken.server.ts';

export const refreshLogin = createServerOnlyFn(async () => {
  const session = await useAppSession();
  if (session.data.login == null) {
    throw await resetLoginAndGoHomeFn();
  }
  const login = session.data.login;

  const newAuth = await getOAuth({
    refreshToken: login.oauth.refreshToken,
  });
  if (newAuth == null) {
    throw await resetLoginAndGoHomeFn();
  }

  const updatedLogin = {
    profile: login.profile,
    oauth: newAuth,
  } satisfies Login;

  await session.update({
    login: updatedLogin,
  });

  return updatedLogin;
});
