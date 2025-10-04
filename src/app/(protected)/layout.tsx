import { auth } from "@/features/auth/config/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session === null) redirect("/signin");
  // TODO: additional-info
  // if (session.user.info === null) redirect("/additional-info");
  return children;
}
