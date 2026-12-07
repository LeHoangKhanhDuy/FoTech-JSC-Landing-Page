import Link from "next/link";
import { content } from "@/data/content";

export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link className={`text-2xl font-bold tracking-tight ${inverted ? "text-white" : "text-brand-dark"}`} href="/">
      {content.logo.main}
      {content.logo.accent}
    </Link>
  );
}
