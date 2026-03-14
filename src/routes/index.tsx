import { createFileRoute } from '@tanstack/react-router';
import { createServerFn, useServerFn } from '@tanstack/react-start';
import { initiateLogin } from '#/lib/login.server.ts';

export const Route = createFileRoute('/')({ component: App });

export const initiateLoginServerFn = createServerFn({
  method: 'POST',
}).handler(initiateLogin);

function App() {
  const initiate = useServerFn(initiateLoginServerFn);

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <button onClick={() => initiate()}>Initiate Login</button>
    </main>
  );
}
