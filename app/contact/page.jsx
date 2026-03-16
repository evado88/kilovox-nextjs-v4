"use client";
import { track } from "../../components/analytics";
import Section from "../../components/Section";
import { Mail, Phone, MapPin } from "lucide-react";

import { useState } from "react";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [status, setStatus] = useState(null);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.msg,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Failed");
      setStatus("sent");
      track("contact_submit", { status: "sent" });
    } catch (e) {
      setStatus("error");
      track("contact_submit", { status: "error" });
    }
  }

  function OldForm() {
    return (
      <Section className="py-14">
        <h1 className="text-4xl font-black text-white">Contact</h1>
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-6 border border-slate-200 grid grid-cols-1 gap-4 mt-6"
        >
          <input
            placeholder="Your name"
            className="rounded-xl border border-slate-300 px-4 py-2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="you@company.com"
            type="email"
            className="rounded-xl border border-slate-300 px-4 py-2"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            placeholder="Briefly describe your plant/process & goals"
            className="rounded-xl border border-slate-300 px-4 py-2 h-28"
            value={form.msg}
            onChange={(e) => setForm({ ...form, msg: e.target.value })}
          />
          <button
            type="submit"
            className="rounded-xl px-5 py-3 font-semibold bg-slate-900 text-white hover:bg-slate-800"
          >
            Send
          </button>
          {status === "sending" && <p>Sending…</p>}
          {status === "sent" && (
            <p className="text-emerald-400">
              Thanks! We’ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-rose-400">Error. Try again.</p>
          )}
        </form>
      </Section>
    );
  }
  return (
    <main>
      <Section className="py-14">
        <div className="w-full max-w-4xl bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center text-green-400">
            Contact Us
          </h2>

          <p className="text-gray-400 text-center mb-10">
            Have questions about our platform? Reach out to our
            team — we’ll get back to you shortly.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Mail className="text-green-400" />
                <span>Sales@kilo-vox.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-green-400" />
                <span>Info@kilo-vox.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-green-400" />
                <span>Support@kilo-vox.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-green-400" />
                <span>+27  (79) 940 3541</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-green-400" />
                <span>+260 (976) 627 838</span>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-1 text-sm text-gray-400">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-gray-800 text-gray-100 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm text-gray-400">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-gray-800 text-gray-100 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm text-gray-400">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 bg-gray-800 text-gray-100 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-gray-900 font-semibold py-2 rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </Section>
    </main>
  );
}
