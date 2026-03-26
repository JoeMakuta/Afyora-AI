"use client";

import { useState, useEffect } from "react";
import { auth, googleProvider, signInWithPopup, onAuthStateChanged } from "@/lib/firebase";
import { LogIn, LogOut, User } from "lucide-react";

export function Auth() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (err) {
      console.error(err);
    }
  };

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#141414]/10 flex items-center justify-center overflow-hidden">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover" />
            ) : (
              <User size={18} />
            )}
          </div>
          <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">{user.displayName}</span>
        </div>
        <button 
          onClick={handleLogout}
          className="p-2 hover:bg-[#141414]/5 rounded-full transition-all"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={handleLogin}
      className="flex items-center gap-2 px-4 py-2 bg-[#141414] text-white rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-black transition-all"
    >
      <LogIn size={14} />
      Login
    </button>
  );
}
