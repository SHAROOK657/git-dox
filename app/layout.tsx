import type { Metadata } from "next";
import "./globals.css";
import { createServerSupabaseClient } from "@/src/lib/supabase-server";
import { AuthProvider } from "@/src/providers/AuthProvider";
import { ThemeSync } from "@/src/UI/shared/ThemeSync";

export const metadata: Metadata = {
  title: "Roteen",
  description: "Question-first exam preparation platform built with a clean controller-driven architecture.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerSupabaseClient();
  const [{ data: sessionData }, { data: userData }] = await Promise.all([
    supabase.auth.getSession(),
    supabase.auth.getUser(),
  ]);

  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-white text-slate-950 transition-colors dark:bg-[#111111] dark:text-slate-100">
        <ThemeSync />
        <AuthProvider
          initialSession={sessionData.session}
          initialUser={userData.user}
        >
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
