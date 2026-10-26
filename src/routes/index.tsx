import { createFileRoute } from "@tanstack/react-router";
import { SolarXGame } from "@/game/solar-x";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <SolarXGame />;
}
