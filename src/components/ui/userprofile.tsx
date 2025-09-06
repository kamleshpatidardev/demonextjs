import { auth } from "@/auth";
import Link from "next/link";
import Image from "next/image";

export default async function UserProfile() {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  return (
    <>
        {isLoggedIn ? ( 
            <div className="flex items-center lg:order-2">
                <span className="text-gray-800 dark:text-white font-medium mr-4">Hello, {session?.user?.name}</span>
                <Link href="/profile">
                <Image
                  src={session?.user?.image ?? '/default-user.png'}
                  width={40}
                  height={40}
                  alt="User Image"
                  className="rounded-full"
                />
                </Link>
            </div>
        ) : (
            <div>
                <Link href="/login" className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800">Log in</Link>
            </div>
        )}    
    </>
  );
}