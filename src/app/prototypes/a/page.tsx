import type { Metadata } from "next";
import { JournalPrototype } from "./journal-client";

export const metadata: Metadata = {
  title: "Prototype A — The Architectural Journal",
};

export default function PrototypeAPage() {
  return <JournalPrototype />;
}
