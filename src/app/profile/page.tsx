import { signOut } from '@/auth';
import { auth } from '@/auth';
import Image from 'next/image';

export default async function ProfilePage() {
  const session = await auth();
  console.log('Session data in profile page', session);
  return (
    <div className="flex flex-col items-center justify-between p-24">
      <h1>Profile Page</h1>
      <p>Welcome to your profile!</p>
      <p>Your Email: <b>{session?.user?.email}</b></p>
      <p>
        <Image
          src={session?.user?.image ?? '/default-user.png'}
          width={80}
          height={80}
          alt="User Image"
        />
      </p>
      <form
          action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}
        >
          <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <div className="hidden md:block">Sign Out</div>
          </button>
         </form> 
    </div>
  );
}