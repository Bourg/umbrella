import { useAppSession } from '#/lib/session.server.ts';
import { createServerOnlyFn } from '@tanstack/react-start';
import { getMe } from '#/soundcloud.server.ts';
import { ok } from '@oazapfts/runtime';
import { fetchTokens } from '#/lib/auth/fetchTokens.server.ts';
import { redirect } from '@tanstack/router-core';
import { resetLoginAndGoHomeFn } from '#/lib/auth/login.functions.ts';
import { bearerAuth } from '#/lib/auth.server.ts';
import { z } from 'zod';
import { upsertUser } from '#/lib/auth/userRepository.server.ts';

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

    const fetchedTokens = await fetchTokens({
      code,
      codeVerifier,
    });
    if (fetchedTokens == null) {
      throw await resetLoginAndGoHomeFn();
    }

    const { urn } = await fetchMe(fetchedTokens.accessToken);

    await upsertUser(urn, fetchedTokens);

    // Do not update the session until the tokens are persisted
    await session.update({
      ongoingLogin: undefined,
      login: {
        urn,
      },
    });
  },
);

// TODO move this out to an api package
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
