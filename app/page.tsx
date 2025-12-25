"use client";

import { useState } from "react";
import { AVATARS } from "@/app/lib/constants";
import InteractiveAvatar from "@/components/InteractiveAvatar";

export default function App() {
  const [selectedAvatar, setSelectedAvatar] = useState("Ann_Therapist_public");
  const [page, setPage] = useState(1);
  return (
    <div className="min-h-screen w-full bg-white flex flex-col font-sans">
      <nav className="w-full flex items-center justify-between px-8 py-6 bg-white shadow border-b border-zinc-200">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-blue-700 tracking-wide">
            Explainable
          </span>
        </div>
        <div className="flex gap-8 text-zinc-700 font-medium">
          <a href="#features" className="hover:text-blue-700">
            Features
          </a>
          <a href="#avatars" className="hover:text-blue-700">
            Avatars
          </a>
          <a href="#contact" className="hover:text-blue-700">
            Contact
          </a>
        </div>
      </nav>
      {page === 1 && (
        <header className="w-full flex flex-col items-center justify-center py-16 bg-white border-b border-zinc-200">
          <h1 className="text-5xl font-extrabold text-blue-800 mb-4 text-center">
            Welcome to Explainable
          </h1>
          <p className="text-xl text-zinc-700 mb-6 text-center max-w-2xl">
            Empowering your business with interactive AI avatars. Choose your
            avatar and start a conversation now!
          </p>
          <a
            href="#avatars"
            className="px-8 py-3 rounded-lg bg-blue-700 text-white font-bold shadow hover:bg-blue-800 transition"
          >
            Get Started
          </a>
        </header>
      )}
      {page === 1 && (
        <section id="features" className="w-full flex flex-col items-center justify-center py-12 bg-white border-b border-zinc-200">
          <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full px-8">
            <div className="flex flex-col items-center bg-blue-50 rounded-xl p-6 shadow border border-blue-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 20h.01M12 4h.01" /></svg>
              <h3 className="text-lg font-bold text-blue-800 mb-2">AI-Powered Avatars</h3>
              <p className="text-zinc-700 text-center">Interact with intelligent avatars that understand and respond to your queries in real time.</p>
            </div>
            <div className="flex flex-col items-center bg-blue-50 rounded-xl p-6 shadow border border-blue-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6" /></svg>
              <h3 className="text-lg font-bold text-blue-800 mb-2">Multilingual Support</h3>
              <p className="text-zinc-700 text-center">Communicate in multiple languages with seamless translation and voice capabilities.</p>
            </div>
            <div className="flex flex-col items-center bg-blue-50 rounded-xl p-6 shadow border border-blue-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" /></svg>
              <h3 className="text-lg font-bold text-blue-800 mb-2">Customizable Experience</h3>
              <p className="text-zinc-700 text-center">Personalize your avatar and chat experience to match your preferences and needs.</p>
            </div>
          </div>
        </section>
      )}
      <main
        id="avatars"
        className="max-w-5xl w-full flex flex-col items-center justify-center gap-10 p-10 mx-auto"
      >
        {page === 1 ? (
          <>
            <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
              Choose Your Avatar
            </h2>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {AVATARS.map((avatar) => (
                <div
                  key={avatar.avatar_id}
                  className={`flex flex-col items-center cursor-pointer transition-all duration-200 hover:scale-105 ${
                    selectedAvatar === avatar.avatar_id
                      ? "ring-4 ring-blue-400 bg-blue-50"
                      : ""
                  } rounded-2xl p-4 shadow border border-zinc-200`}
                  onClick={() => setSelectedAvatar(avatar.avatar_id)}
                >
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-24 h-24 object-cover rounded-full border-4 border-blue-200 shadow mb-2"
                    onError={(e) => {
                      e.currentTarget.src = "/demo.png";
                    }}
                  />
                  <span className="text-base font-semibold text-blue-800 text-center break-words w-full max-w-[120px] whitespace-normal leading-tight">
                    {avatar.name}
                  </span>
                  {selectedAvatar === avatar.avatar_id && (
                    <span className="mt-1 text-xs text-blue-500 font-mono break-words w-full max-w-[120px] whitespace-normal leading-tight">
                      ID: {avatar.avatar_id}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <button
              className="mt-10 px-8 py-3 rounded-lg bg-blue-700 text-white font-bold shadow hover:bg-blue-800 transition"
              onClick={() => setPage(2)}
            >
              Next: Live Chat
            </button>
          </>
        ) : page === 2 ? (
          <div className="w-full mt-10 flex flex-col items-center justify-center bg-white rounded-xl p-8 shadow border border-zinc-200">
            <span className="text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-blue-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2h2m2-4h4m-4 0a2 2 0 00-2 2v2h8V6a2 2 0 00-2-2m-4 0V2m4 4V2"
                />
              </svg>
              Live Chat
            </span>
            <InteractiveAvatar avatarName={selectedAvatar} />
            <div className="flex gap-4 mt-8">
              <button
                className="px-8 py-3 rounded-lg bg-blue-700 text-white font-bold shadow hover:bg-blue-800 transition"
                onClick={() => setPage(1)}
              >
                Back to Avatars
              </button>
              <button
                className="px-8 py-3 rounded-lg bg-green-600 text-white font-bold shadow hover:bg-green-700 transition"
                onClick={() => setPage(3)}
              >
                Next Page
              </button>
            </div>
          </div>
        ) : (
          <main className="max-w-5xl w-full flex flex-col items-center justify-center gap-10 p-10 mx-auto">
            <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
              Welcome to Page 3!
            </h2>
            <p className="text-lg text-zinc-700 mb-6 text-center max-w-2xl">
              This is the next page after Live Chat. Add your content here.
            </p>
            <button
              className="px-8 py-3 rounded-lg bg-blue-700 text-white font-bold shadow hover:bg-blue-800 transition"
              onClick={() => setPage(2)}
            >
              Back to Live Chat
            </button>
          </main>
        )}
      </main>
      <footer
        id="contact"
        className="w-full py-8 bg-white border-t border-zinc-200 mt-16 flex flex-col items-center"
      >
        <span className="text-zinc-600">
          &copy; {new Date().getFullYear()} Explainable. All rights reserved.
        </span>
        <div className="flex gap-6 mt-2">
          <a
            href="https://www.linkedin.com/company/explainable"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-blue-700"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.838-1.563 3.036 0 3.6 2.001 3.6 4.601v5.595z" />
            </svg>
            LinkedIn
          </a>
          <a href="#" className="text-blue-700 hover:underline">
            Twitter
          </a>
          <a href="#" className="text-blue-700 hover:underline">
            Facebook
          </a>
        </div>
      </footer>
    </div>
  );
}
