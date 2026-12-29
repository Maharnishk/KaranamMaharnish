import type { Metadata } from "next";
import { ExperimentalPrototype } from "./experimental-client";

export const metadata: Metadata = {
  title: "Prototype C — The Experimental Engineer",
};

export default function PrototypeCPage() {
  return <ExperimentalPrototype />;
}
