import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import z from 'zod';
import { JWT } from 'next-auth/jwt';
import { Session } from 'next-auth';

declare module "next-auth" {
  interface User {
    id?: string;
    email?: string;
    image?: string;
    firstName?: string;
    lastName?: string;
    gender?: string;
  }
  interface Session {
    user: {
      id?: string;
      email?: string;
      image?: string;
      firstName?: string;
      lastName?: string;
      gender?: string;
      [key: string]: any;
    };
  }
}


async function getUser(email: string, password: string) {
  const res = await fetch('https://dummyjson.com/user/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({    
    username: email,
    password: password,
    expiresInMins: 30,
  }),
  });
  const data = res.json();
  if ('username' in await data) {
    return data;
  } else {
    return null;
  }
}
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [Credentials({
    name: 'Credentials',
    async authorize(credentials) {
        const parsedCredentials = z.object({
            email: z.string(),
            password: z.string().min(6),
        }).safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email, password);
          if (user) {
            //return user;
            return { 
              id: user.id, 
              name: user.firstName + ' ' + user.lastName, 
              email: user.email, 
              firstName: user.firstName, 
              lastName: user.lastName,
              image: user.image 
            };
          } else {
            return null;
          }
        }
        return null;
    },       

  })],

  callbacks: {
    async jwt({ token, user }: { token: JWT; user: any }): Promise<JWT> {
      if (user) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.email = user.email;
        token.image = user.image;
        token.gender = user.gender;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }): Promise<Session> {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.image = token.image as string;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.gender = token.gender as string;
      }
      return session;
  },
  },
  

});