"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}><div><p style={{ color: "#c86b4e" }}>Something went quiet.</p><h1>We couldn’t load your feed.</h1><button onClick={reset} style={{ marginTop: 16, background: "#25231f", color: "white", borderRadius: 24, padding: "11px 18px" }}>Try again</button></div></main>;
}
