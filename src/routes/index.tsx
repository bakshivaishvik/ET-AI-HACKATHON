import { createFileRoute } from "@tanstack/react-router";
import SentinelApp from "@/components/sentinel/SentinelApp";

export const Route = createFileRoute("/")({
  component: SentinelApp,
});
