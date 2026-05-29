"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Welcome() {
  return (
    <main className="app-bg grid place-items-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-lg p-12 text-center"
      >
        <h1 className="font-display text-2xl font-bold text-white">Account created successfully!</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm text-white/75">
          You have successfully created an account with us. Let’s set up your profile and generate your AI avatar.
        </p>
        <Link href="/onboarding/measurements" className="btn-primary mt-8 inline-flex">Set up my profile</Link>
      </motion.div>
    </main>
  );
}
