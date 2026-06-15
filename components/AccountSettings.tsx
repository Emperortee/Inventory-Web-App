"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Bell,
  Monitor,
  Settings,
  Pencil,
  ChevronRight,
} from "lucide-react";

type Tab = "profile" | "auth" | "notifications" | "sessions" | "settings";

interface AccountSettingsProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
  } | null;
}

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "profile", label: "My Profile", icon: <User size={15} /> },
  { id: "auth", label: "Emails & Auth", icon: <Mail size={15} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={15} /> },
  { id: "sessions", label: "Active Sessions", icon: <Monitor size={15} /> },
  { id: "settings", label: "Settings", icon: <Settings size={15} /> },
];

export default function AccountSettings({ user }: AccountSettingsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [marketing, setMarketing] = useState(true);
   const router = useRouter()

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  return (
    <div className="flex border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm min-h-120">
      {/* Left Nav */}
      <aside className="w-52 border-r border-gray-200 py-5 px-3 shrink-0">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-3">
          Account Settings
        </p>
        <nav className="flex flex-col gap-0.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                activeTab === tab.id
                  ? "bg-gray-100 text-gray-900 font-medium"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
            >
              <span className="opacity-70">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Right Content */}
      <main className="flex-1 px-8 py-6">
        {/* My Profile */}
        {activeTab === "profile" && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-5">
              My Profile
            </h2>

            {/* Username Row */}
            <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-800">User name</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  This is a display name and is not used for authentication
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600 p-1.5 rounded hover:bg-gray-100 transition-colors">
                <Pencil size={15} />
              </button>
            </div>

            {/* Profile Image Row */}
            <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Profile image
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Upload your own image as your avatar
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600">
                {initials}
              </div>
            </div>
          </div>
        )}

        {/* Emails & Auth */}
        {activeTab === "auth" && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-5">
              Emails & Auth
            </h2>

            {/* Emails Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-800">Emails</p>
                <button className="text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors">
                  Add an email
                </button>
              </div>
              <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-3">
                <span className="text-sm text-gray-700">{user?.email}</span>
                <span className="text-xs bg-gray-800 text-white px-2 py-0.5 rounded">
                  Primary
                </span>
                <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded">
                  Unverified
                </span>
                <span className="text-xs text-gray-400 ml-1">
                  Used for sign-in
                </span>
                <button className="ml-auto text-gray-300 hover:text-gray-500">
                  •••
                </button>
              </div>
            </div>

            {/* Password Section */}
            <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-800">Password</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Update your password
                </p>
              </div>
              <button className="text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors">
                Update password
              </button>
            </div>

            {/* MFA Section */}
            <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Multi-factor authentication
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Multi-factor authentication is currently disabled.
                </p>
              </div>
              <button className="text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors">
                Enable MFA
              </button>
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-5">
              Notifications
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Choose which emails you want to receive
            </p>

            {/* Transactional */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-6 bg-gray-200 rounded-full relative cursor-not-allowed opacity-60">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
              </div>
              <span className="text-sm text-gray-700">Transactional</span>
              <span className="text-xs text-gray-400">(cannot be disabled)</span>
            </div>

            {/* Marketing */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMarketing(!marketing)}
                className={`w-10 h-6 rounded-full relative transition-colors ${
                  marketing ? "bg-gray-800" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
                    marketing ? "left-5" : "left-1"
                  }`}
                />
              </button>
              <span className="text-sm text-gray-700">Marketing</span>
            </div>
          </div>
        )}

        {/* Active Sessions */}
        {activeTab === "sessions" && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-5">
              Active Sessions
            </h2>
            <div className="text-sm text-gray-400 py-8 text-center border border-dashed border-gray-200 rounded-lg">
              Session management coming soon
            </div>
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-5">
              Settings
            </h2>

            {/* Sign out row */}
            <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-800">Sign out</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  End your current session
                </p>
              </div>
              <button
                onClick={async () => {
                  await authClient.signOut();
                  router.push("/auth/sign-in");
                }}
                className="text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}