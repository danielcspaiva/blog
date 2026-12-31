import { notFound } from "next/navigation";

// Unknown URLs land here so they get the localized 404 (with header, footer
// and theme) instead of the bare global one.
export default function CatchAll() {
  notFound();
}
