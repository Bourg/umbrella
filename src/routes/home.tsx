import { createFileRoute } from '@tanstack/react-router';
import { useAppSession } from '#/lib/session.server.ts';

export const Route = createFileRoute('/home')({
  component: RouteComponent,
  loader: async () => {
    const session = await useAppSession();

    return { login: session.data.login };
  },
});

function RouteComponent() {
  const { login } = Route.useLoaderData();

  return login == null ? (
    <p>Not logged in.</p>
  ) : (
    <pre>{JSON.stringify(login, null, 2)}</pre>
  );
}
