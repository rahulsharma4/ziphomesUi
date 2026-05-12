import { Suspense } from "react";
import LoginClient from "./LoginClient";

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="p-4 text-center text-[14px] text-[#64748B]">Processing...</p>}>
      <LoginClient />
    </Suspense>
  );
}
