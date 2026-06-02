"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#222222] text-white">
      <div className="max-w-[1440px] mx-auto px-6 py-16 text-center">
        <h2 className="text-[30px] font-bold text-[#FFD700] mb-6">Go!</h2>
        <div className="text-[15px] text-[#b6b6b6] mb-6">
          <p>Ulaanbaatar, Mongolia</p>
          <p>hello@go.mn</p>
        </div>
        <div className="flex justify-center gap-6">
          {["Instagram", "TikTok", "Facebook"].map((p) => (
            <Link key={p} href="#" className="text-[13px] text-[#b6b6b6] hover:text-white">{p}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
