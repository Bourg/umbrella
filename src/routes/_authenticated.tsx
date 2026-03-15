import { createFileRoute } from '@tanstack/react-router';
import {
  getProfileFn,
  resetLoginAndGoHomeFn,
} from '#/lib/login/login.functions.ts';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async () => {
    const profile = await getProfileFn();
    if (profile == null) {
      throw await resetLoginAndGoHomeFn();
    } else {
      return { profile };
    }
  },
});
