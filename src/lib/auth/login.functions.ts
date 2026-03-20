import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { useAppSession } from '#/lib/session.server.ts';
import { initiateLogin } from '#/lib/auth/initiateLogin.server.ts';
import { completeLogin } from '#/lib/auth/completeLogin.server.ts';
import { redirect } from '@tanstack/router-core';

export const isLoggedInFn = createServerFn({ method: 'GET' }).handler(
  async () => {
    const session = await useAppSession();

    return session.data.login != null;
  },
);

export const resetLoginAndGoHomeFn = createServerFn({ method: 'POST' }).handler(
  async () => {
    const session = await useAppSession();
    await session.clear();

    return redirect({ to: '/' });
  },
);

export const initiateLoginFn = createServerFn({
  method: 'POST',
}).handler(() => initiateLogin());

export const completeLoginFn = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ code: z.string(), state: z.string() }))
  .handler(({ data }) => completeLogin(data));
