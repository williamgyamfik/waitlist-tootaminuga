"use client";

import React, { useState, FormEvent } from "react";
import { Mail, User, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWaitlist } from "@/contexts/WaitlistContext";
import { cn } from "@/lib/utils";
import type { WaitlistEntryType } from "@/types/waitlist";

interface WaitlistFormProps {
  onSuccess?: (email: string) => void;
  variant?: "default" | "compact";
  className?: string;
  defaultType?: WaitlistEntryType;
}

export function WaitlistForm({
  onSuccess,
  variant = "default",
  className,
  defaultType = "customer",
}: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState<WaitlistEntryType>(defaultType);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const { addEntry, isEmailSignedUp } = useWaitlist();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setIsSubmitting(false);
      return;
    }

    // Check if already signed up
    if (isEmailSignedUp(email)) {
      setError("This email is already on the waitlist");
      setIsSubmitting(false);
      return;
    }

    // Add to waitlist
    const success = await addEntry(email, name, type);

    if (success) {
      setIsSuccess(true);
      if (onSuccess) {
        onSuccess(email);
      }
      // Reset form after a delay
      setTimeout(() => {
        setEmail("");
        setName("");
        setIsSuccess(false);
      }, 3000);
    } else {
      setError("Something went wrong. Please try again.");
    }

    setIsSubmitting(false);
  };

  if (isSuccess) {
    return (
      <div
        className={cn(
          "rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm p-6 text-center",
          className
        )}
      >
        <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-white" />
        <h3 className="mb-2 text-lg font-semibold text-white">
          You&apos;re on the list!
        </h3>
        <p className="text-sm text-white/90">
          We&apos;ll notify you when TöötaMinuga launches. Get ready for
          sparkling clean homes!
        </p>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("w-full", className)}>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/40" />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Enter your email"
              className="h-12 w-full rounded-lg border border-white/20 bg-white/90 backdrop-blur-sm pl-10 pr-4 text-sm text-black placeholder:text-black/50 outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:bg-white"
              required
              disabled={isSubmitting}
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 bg-black text-white hover:bg-black/90 hover:text-white border border-white/20"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Join Waitlist"
            )}
          </Button>
        </form>
        {error && (
          <p className="mt-2 text-sm text-white/90" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      {defaultType === "customer" && (
        <div className="flex gap-2 rounded-lg border border-white/20 bg-white/10 p-1 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setType("customer")}
            className={cn(
              "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all",
              type === "customer"
                ? "bg-white text-green-700 shadow-sm"
                : "text-white/80 hover:text-white"
            )}
          >
            I&apos;m a Customer
          </button>
          <button
            type="button"
            onClick={() => setType("service-provider")}
            className={cn(
              "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all",
              type === "service-provider"
                ? "bg-white text-green-700 shadow-sm"
                : "text-white/80 hover:text-white"
            )}
          >
            I&apos;m a Cleaner
          </button>
        </div>
      )}
      <div className="space-y-3">
        <div className="relative">
          <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-black/40" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={
              type === "service-provider"
                ? "Your name (required)"
                : "Your name (optional)"
            }
            className="h-12 w-full rounded-lg border border-white/20 bg-white/90 backdrop-blur-sm pl-11 pr-4 text-sm text-black placeholder:text-black/50 outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:bg-white"
            disabled={isSubmitting}
            required={type === "service-provider"}
          />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-black/40" />
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="Enter your email address"
            className={cn(
              "h-12 w-full rounded-lg border border-white/20 bg-white/90 backdrop-blur-sm pl-11 pr-4 text-sm text-black placeholder:text-black/50 outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:bg-white",
              error && "border-red-500"
            )}
            required
            disabled={isSubmitting}
          />
        </div>
      </div>
      {error && (
        <p className="text-sm text-white/90" role="alert">
          {error}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        className="w-full bg-black text-white hover:bg-black/90 hover:text-white border border-white/20"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Joining...
          </>
        ) : (
          "Join the Waitlist"
        )}
      </Button>
      <p className="text-center text-xs text-white/80">
        Be the first to know when we launch. No spam, unsubscribe anytime.
      </p>
    </form>
  );
}
