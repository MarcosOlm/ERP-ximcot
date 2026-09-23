import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: LeandingPage });

function LeandingPage() {
  return <h1 className="text-lg-display">Leanding page</h1>;
}
