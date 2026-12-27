import { Gavel, HeartPulse, PoundSterling, Smile } from "lucide-react";
import type { CategoryId } from "@/lib/papers";

export function CategoryIcon({
  id,
  size = 26,
}: {
  id: CategoryId;
  size?: number;
}) {
  if (id === "wealth") return <PoundSterling size={size} aria-hidden />;
  if (id === "health") return <HeartPulse size={size} aria-hidden />;
  if (id === "happiness") return <Smile size={size} aria-hidden />;
  return <Gavel size={size} aria-hidden />;
}
