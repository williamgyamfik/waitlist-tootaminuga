"use client";

import React, { useState } from "react";
import {
  Download,
  Mail,
  Calendar,
  Users,
  Copy,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWaitlist } from "@/contexts/WaitlistContext";
import type { WaitlistEntryType } from "@/types/waitlist";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function AdminPage() {
  const { entries, totalSignups, getEntriesByType } = useWaitlist();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<WaitlistEntryType | "all">(
    "all"
  );

  const filteredEntries =
    filterType === "all"
      ? entries
      : entries.filter((entry) => entry.type === filterType);

  const exportToCSV = () => {
    const headers = ["Type", "Name", "Email", "Signed Up At", "Notified"];
    const rows = filteredEntries.map((entry) => [
      entry.type === "customer" ? "Customer" : "Service Provider",
      entry.name || "",
      entry.email,
      entry.signedUpAt.toLocaleString(),
      entry.notified ? "Yes" : "No",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tootaminuga-waitlist-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const exportEmails = () => {
    const emails = filteredEntries.map((entry) => entry.email).join(", ");
    navigator.clipboard.writeText(emails);
    alert("Emails copied to clipboard!");
  };

  const customerCount = getEntriesByType("customer").length;
  const providerCount = getEntriesByType("service-provider").length;

  const copyEmail = (email: string, id: string) => {
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <div className="border-b border-border bg-white dark:bg-black">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">
              ← Back to Home
            </span>
          </Link>
          <div className="text-sm text-muted-foreground">Admin Dashboard</div>
        </div>
      </div>

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Stats */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-foreground">
              Waitlist Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage and export waitlist signups
            </p>
          </div>

          {/* Stats Cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm dark:bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Signups</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {totalSignups}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm dark:bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Customers</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {customerCount}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm dark:bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10 text-green-600 dark:text-green-400">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cleaners</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {providerCount}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm dark:bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">This Week</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {
                      entries.filter((e) => {
                        const weekAgo = new Date();
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        return e.signedUpAt > weekAgo;
                      }).length
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter and Export Buttons */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <Button
                onClick={() => setFilterType("all")}
                variant={filterType === "all" ? "default" : "outline"}
                size="sm"
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                All ({totalSignups})
              </Button>
              <Button
                onClick={() => setFilterType("customer")}
                variant={filterType === "customer" ? "default" : "outline"}
                size="sm"
              >
                Customers ({customerCount})
              </Button>
              <Button
                onClick={() => setFilterType("service-provider")}
                variant={
                  filterType === "service-provider" ? "default" : "outline"
                }
                size="sm"
              >
                Cleaners ({providerCount})
              </Button>
            </div>
            <div className="flex gap-2">
              <Button onClick={exportToCSV} className="gap-2">
                <Download className="h-4 w-4" />
                Export to CSV
              </Button>
              <Button
                onClick={exportEmails}
                variant="outline"
                className="gap-2"
              >
                <Copy className="h-4 w-4" />
                Copy Emails
              </Button>
            </div>
          </div>

          {/* Waitlist Entries */}
          {filteredEntries.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-muted/50 p-12 text-center">
              <Mail className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                No entries yet
              </h3>
              <p className="text-muted-foreground">
                Waitlist entries will appear here once people start signing up
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-white shadow-sm dark:bg-black">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        #
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Signed Up
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredEntries
                      .sort(
                        (a, b) =>
                          b.signedUpAt.getTime() - a.signedUpAt.getTime()
                      )
                      .map((entry, idx) => (
                        <tr
                          key={entry.id}
                          className="transition-colors hover:bg-muted/50"
                        >
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                            {idx + 1}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <span
                              className={cn(
                                "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                                entry.type === "customer"
                                  ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                  : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              )}
                            >
                              {entry.type === "customer"
                                ? "Customer"
                                : "Cleaner"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-foreground">
                            {entry.name || (
                              <span className="text-muted-foreground italic">
                                —
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <div className="flex items-center gap-2">
                              <a
                                href={`mailto:${entry.email}`}
                                className="text-foreground hover:text-primary hover:underline"
                              >
                                {entry.email}
                              </a>
                              <button
                                onClick={() => copyEmail(entry.email, entry.id)}
                                className="text-muted-foreground hover:text-foreground"
                                aria-label="Copy email"
                              >
                                {copiedId === entry.id ? (
                                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                            {formatDate(entry.signedUpAt)}
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                            <a
                              href={`mailto:${entry.email}`}
                              className="text-primary hover:underline"
                            >
                              Email
                            </a>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
