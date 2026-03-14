import { createServerFn } from '@tanstack/react-start';
import {
  completeLogin,
  initiateLogin,
  isLoggedIn,
  useAccessToken,
} from '#/lib/login.server.ts';
import { z } from 'zod';

export const isLoggedInFn = createServerFn({ method: 'GET' }).handler(
  isLoggedIn,
);

export const initiateLoginFn = createServerFn({
  method: 'POST',
}).handler(initiateLogin);

export const completeLoginFn = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ code: z.string(), state: z.string() }))
  .handler(({ data }) => completeLogin(data));

// TODO remove this
export const useAccessTokenFn = createServerFn({ method: 'GET' }).handler(
  useAccessToken,
);
