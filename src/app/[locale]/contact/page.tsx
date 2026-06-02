"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form:", formData);
  };

  return (
    <>
      <section className="bg-[#FFD700] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <h1 className="text-[48px] font-black text-[#222222]">Contact Us</h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-[22px] font-bold mb-6">Contact Info</h2>
              <p className="mb-2">Ulaanbaatar, Mongolia</p>
              <p className="mb-2">hello@go.mn</p>
              <p>+976 9911 2233</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-[#f5f5f5] p-8">
              <h2 className="text-[22px] font-bold mb-6">Send Message</h2>
              <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full h-12 px-4 mb-4 bg-white" required />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full h-12 px-4 mb-4 bg-white" required />
              <textarea placeholder="Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={5} className="w-full px-4 py-3 mb-4 bg-white resize-none" required />
              <button type="submit" className="px-8 py-4 bg-[#222222] text-white text-[13px] font-bold">Send</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
