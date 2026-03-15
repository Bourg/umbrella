import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { redirect } from '@tanstack/router-core';
import { completeLoginFn } from '#/lib/login/login.functions.ts';

export const Route = createFileRoute('/login/redirect')({
  validateSearch: z.object({ code: z.string(), state: z.string() }),
  loaderDeps: ({ search: { code, state } }) => ({
    code,
    state,
  }),
  loader: async ({ deps: { code, state } }) => {
    await completeLoginFn({ data: { code, state } });

    throw redirect({ to: '/dashboard' });
  },
});
