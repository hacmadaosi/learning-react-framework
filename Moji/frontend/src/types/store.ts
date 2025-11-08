import type { User } from "./user";

export interface AuthState {
    accessToken: string | null,
    user: User | null,
    loading: boolean,
    signUp: (userName: string, password: string, email: string, firstName: string, lastName: string) => Promise<void>,
    signIn: (userName: string, password: string) => Promise<void>,
    clsState: () => void
    setAccessToken: (setAccessToken: string) => void
    signOut: () => Promise<void>,
    fetchMe: () => Promise<void>,
    refresh: () => Promise<void>
} 