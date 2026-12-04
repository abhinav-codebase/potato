"use client";
import Link from "next/link";
import { authClient } from "@/features/auth/lib/auth-client";

const Logo = () => {
  const { data: session } = authClient.useSession();
  return (
    <Link href={session?.user ? "/dashboard" : "/"}>
      <p className="text-lg font-medium tracking-tighter">Potato</p>
    </Link>
  );
};

export default Logo;
