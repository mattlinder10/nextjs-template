"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/features/auth/config/client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/signin");
  }

  return (
    <div>
      <p>Home</p>
      <Button onClick={handleSignOut}>Sign Out</Button>
    </div>
  );
}
