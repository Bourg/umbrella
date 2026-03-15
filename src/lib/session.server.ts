import { useSession } from '@tanstack/react-start/server';
import { z } from 'zod';

const settings = z
  .object({ sessionSecret: z.string() })
  .parse({ sessionSecret: process.env.SESSION_SECRET });

export interface SessionData {
  ongoingLogin?: OngoingLogin;
  login?: Login;
}

export interface OngoingLogin {
  codeVerifier: string;
  state: string;
}

export interface Login {
  profile: Profile;
  oauth: OAuthState;
}

export interface OAuthState {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export interface Profile {
  username?: string;
  fullName?: string;
}

export async function useAppSession() {
  const session = await useSession<SessionData>({
    name: 'umbrella-session',
    password: settings.sessionSecret,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      httpOnly: true,
    },
  });

  return session;
}
