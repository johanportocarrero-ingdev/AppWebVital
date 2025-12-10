import NextAuth, { NextAuthOptions, DefaultSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { Role } from '@/types/schema';

// Extend the built-in session type
declare module 'next-auth' {
    interface Session {
        user: {
            id: string;
            role: Role;
        } & DefaultSession['user'];
    }
    interface User {
        id: string;
        role: Role;
    }
}

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                // TODO: Replace with actual user lookup from Sheets/DB
                // Mock User for development
                if (credentials?.username === 'admin' && credentials?.password === 'admin') {
                    return { id: '1', name: 'Admin User', role: 'ADMIN' };
                }
                if (credentials?.username === 'tech' && credentials?.password === 'tech') {
                    return { id: '2', name: 'Tech User', role: 'TECHNICAL' };
                }
                return null; // Return null if user not found
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as Role;
            }
            return session;
        }
    },
    pages: {
        signIn: '/auth/signin',
    }
};
