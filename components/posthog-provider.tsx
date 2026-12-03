"use client"

import { PostHogProvider } from "posthog-js/react"

// Project API keys starting with `phc_` are public by design and safe to ship to the browser.
// The inline fallback keeps analytics working on deployments without NEXT_PUBLIC_* env vars.
const FALLBACK_POSTHOG_KEY = "phc_mW3jf7uukAe7TwpyGYzkDhUVyivo7gMMXVJx7TP9PYDi"

/**
 * PostHog analytics provider for the App Router.
 * Reads configuration from NEXT_PUBLIC_POSTHOG_* env variables, with a public-key fallback.
 */
export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY || FALLBACK_POSTHOG_KEY

  // Skip analytics initialization when no key is configured (e.g. local forks).
  if (!apiKey) return <>{children}</>

  return (
    <PostHogProvider
      apiKey={apiKey}
      options={{
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
        // App Router navigations use the History API, so capture a new pageview on each history change.
        capture_pageview: "history_change",
        capture_pageleave: true,
      }}
    >
      {children}
    </PostHogProvider>
  )
}
