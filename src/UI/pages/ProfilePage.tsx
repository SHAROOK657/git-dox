"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { appRoutes } from "@/src/navigation/routes";
import { supabase } from "@/src/lib/supabase";
import { useAuth } from "@/src/providers/AuthProvider";
import { DashboardHeader } from "@/src/UI/layout/DashboardHeader";

type UserProfileRecord = {
  name: string | null;
  gmail: string | null;
  phone_number: string | null;
  standard: string | null;
  school_name: string | null;
  school_type: string | null;
  dob: string | null;
  district: string | null;
  gender: string | null;
  medium_of_education: string | null;
  user_type: string | null;
};

function ProfileField({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4 transition-colors dark:border-[#333] dark:bg-[#222]">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-base font-medium text-slate-800 dark:text-slate-200">
        {value?.trim() ? value : "Not added yet"}
      </p>
    </div>
  );
}

export function ProfilePage() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace(appRoutes.home);
        return;
      }

      const { data, error } = await supabase
        .from("users")
        .select(
          "name, gmail, phone_number, standard, school_name, school_type, dob, district, gender, medium_of_education, user_type",
        )
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
        return;
      }

      setProfile(data);
      setIsLoading(false);
    }

    void loadProfile();
  }, [router]);

  async function handleLogout() {
    setIsLoggingOut(true);
    setErrorMessage("");

    const { error } = await signOut();

    if (error) {
      setErrorMessage(error.message);
      setIsLoggingOut(false);
      return;
    }

    router.replace(appRoutes.home);
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#f6f8fc] text-slate-950 transition-colors dark:bg-[#111111] dark:text-slate-100">
      <DashboardHeader activeLabel="Profile" />

      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="rounded-[2.2rem] border border-slate-200 bg-white p-10 shadow-[0_18px_40px_rgba(148,163,184,0.12)] transition-colors dark:border-[#262626] dark:bg-[#1a1a1a] dark:shadow-none">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-700 dark:text-orange-500">
                Profile
              </p>
              <h1 className="mt-4 font-heading text-5xl font-semibold tracking-tight">
                Student Profile
              </h1>
              <p className="mt-5 max-w-3xl text-xl leading-9 text-slate-600 dark:text-slate-400">
                View your saved student information and manage your account access.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-orange-600 dark:hover:bg-orange-700"
            >
              {isLoggingOut ? "Logging Out..." : "Log Out"}
            </button>
          </div>

          {errorMessage ? (
            <p className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {errorMessage}
            </p>
          ) : null}

          {isLoading ? (
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="h-24 animate-pulse rounded-[1.25rem] border border-slate-200 bg-slate-100 dark:border-[#333] dark:bg-[#222]"
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ProfileField label="Name" value={profile?.name} />
              <ProfileField label="Email" value={profile?.gmail} />
              <ProfileField label="Phone Number" value={profile?.phone_number} />
              <ProfileField label="Standard" value={profile?.standard} />
              <ProfileField label="School Type" value={profile?.school_type} />
              <ProfileField label="School Name" value={profile?.school_name} />
              <ProfileField label="Date of Birth" value={profile?.dob} />
              <ProfileField label="District" value={profile?.district} />
              <ProfileField label="Gender" value={profile?.gender} />
              <ProfileField label="Medium" value={profile?.medium_of_education} />
              <ProfileField label="User Type" value={profile?.user_type} />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
