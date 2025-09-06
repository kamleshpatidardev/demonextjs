import Login from "@/components/ui/Login";
import { Suspense } from "react";

export default function Page() {
    return (
        <>
          <Suspense>
            <Login />
          </Suspense>  
        </>
    )
}