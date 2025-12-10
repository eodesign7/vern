"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 noise-texture flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
          <CardHeader className="text-center">
            <Link href="/" className="text-2xl font-bold tracking-tight mb-4 block">
              Vern.
            </Link>
            <CardTitle className="text-2xl">Sign In</CardTitle>
            <CardDescription>
              Sign in to your account to access cloud features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: Implement login
              }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="bg-neutral-100/80 dark:bg-neutral-800/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  className="bg-neutral-100/80 dark:bg-neutral-800/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-neutral-950 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-950 hover:bg-neutral-900 dark:hover:bg-neutral-100 rounded-[2px]"
              >
                Sign In
              </Button>
              <p className="text-center text-sm text-neutral-500 dark:text-neutral-500">
                Don't have an account?{" "}
                <Link
                  href="/signup"
                  className="text-neutral-950 dark:text-neutral-50 hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

