import { useAppSession } from '#/lib/session.server.ts';
import { createServerOnlyFn } from '@tanstack/react-start';
import { getMe } from '#/soundcloud.server.ts';
import { ok } from '@oazapfts/runtime';
import { blankAsUndefined } from '#/lib/utils.ts';
import { getOAuth } from '#/lib/login/accessToken.server.ts';
import { redirect } from '@tanstack/router-core';
import { resetLoginAndGoHomeFn } from '#/lib/login/login.functions.ts';
import { bearerAuth } from '#/lib/auth.server.ts';
import { z } from 'zod';

export interface CompleteLoginOptions {
  state: string;
  code: string;
}

export const completeLogin = createServerOnlyFn(
  async ({ state: actualState, code }: CompleteLoginOptions) => {
    const session = await useAppSession();

    if (session.data.ongoingLogin == null) {
      throw await resetLoginAndGoHomeFn();
    }
    const { state: expectedState, codeVerifier } = session.data.ongoingLogin;

    if (actualState !== expectedState) {
      await session.clear();
      throw redirect({ to: '/' });
    }

    const oauth = await getOAuth({
      code,
      codeVerifier,
    });
    if (oauth == null) {
      throw await resetLoginAndGoHomeFn();
    }

    const me = await fetchMe(oauth.accessToken);

    await session.update({
      ongoingLogin: undefined,
      login: {
        oauth,
        profile: {
          urn: me.urn,
          username: blankAsUndefined(me.username),
          fullName: blankAsUndefined(me.full_name),
        },
      },
    });
  },
);

const meValidator = z.object({
  urn: z.string(),
  username: z.string().optional(),
  full_name: z.string().optional(),
});

async function fetchMe(accessToken: string) {
  const auth = await bearerAuth({ accessToken });
  const me = await ok(getMe(auth));
  return meValidator.parse(me);
}
