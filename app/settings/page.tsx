// app/settings/page.tsx
import AccountSettings from "@/components/AccountSettings";
import Sidebar from "@/components/sidebar";

import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/sign-in");

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/settings" user={user} />

      <main className="ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500">
            Manage your account settings and preferences.
          </p>
        </div>

        <AccountSettings user={user} />
      </main>
    </div>
  );
}