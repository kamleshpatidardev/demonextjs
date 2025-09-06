import UserData from "@/components/userdata";
import { Suspense } from "react";


export default async function Users() {
  return (
    <>
      <div className="flex flex-col items-center justify-between p-24">
        <h1 className="text-4xl font-bold">Investors</h1>
        <Suspense fallback={<div>Loading Investors...</div>}>
           <UserData />
        </Suspense>
        
      </div>
    </>
  )
}