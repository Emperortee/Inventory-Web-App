"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth/client";

export default function UserButton({ user }: { user: any }) {
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.href = "/auth/sign-in";
  };

  if (!user) return null;

  return (
    <div className="relative">
      {/* Avatar */}
      <button
  onClick={() => setOpen(!open)}
  className="flex items-center space-x-2"
>
  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-sm font-semibold">
    {user.email?.charAt(0).toUpperCase()}
  </div>
  <div className="flex flex-col text-left">
    <span className="text-sm text-white font-medium">{user.name}</span>
    <span className="text-xs text-gray-400">{user.email}</span>
  </div>
</button>

      {/* Dropdown */}
      {open && (
        <div className="absolute bottom-12 left-0 w-48 bg-white text-black rounded-lg shadow-lg p-2 mb-4 ">
          <div className="py-2 text-sm border-b">
            {user.email}
          </div>

          <button
            onClick={() => (window.location.href = "/profile")}
            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
          >
            Profile
          </button>

          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}