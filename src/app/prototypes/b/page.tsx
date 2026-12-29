import type { Metadata } from "next";
import { SystemsPrototype } from "./systems-client";

export const metadata: Metadata = {
  title: "Prototype B — The Systems Interface",
};

export default function PrototypeBPage() {
  return <SystemsPrototype />;
}
