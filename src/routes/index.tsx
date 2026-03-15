import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { redirect } from '@tanstack/router-core';
import { initiateLoginFn, isLoggedInFn } from '#/lib/login/login.functions.ts';

export const Route = createFileRoute('/')({
  component: App,
  loader: async () => {
    const isLoggedIn = await isLoggedInFn();
    if (isLoggedIn) {
      throw redirect({ to: '/dashboard' });
    }
  },
});

function App() {
  const initiate = useServerFn(initiateLoginFn);

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <button onClick={() => initiate()}>Initiate Login</button>
    </main>
  );
}
