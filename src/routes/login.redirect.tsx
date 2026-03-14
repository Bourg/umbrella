import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { completeLoginFn } from '#/lib/login.functions.ts';
import { redirect } from '@tanstack/router-core';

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
  component: RouteComponent,
});

function RouteComponent() {
  const b = Route.useLoaderData();

  return <pre>{JSON.stringify(b, null, 2)}</pre>;
}
