import Link from "next/link";
import { fontVariables } from "@/app/fonts";
import { Providers } from "@/app/providers";

// Fallback 404 for routes outside the [locale] segment. Renders its own document
// because the root layout is a passthrough.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <Providers>
          <main className="grid min-h-screen place-items-center">
            <div className="grid place-items-center gap-3 px-4 text-center">
              <h1 className="font-pixel text-ink-950 dark:text-ink-50 text-2xl tracking-tight">
                404: Not Found
              </h1>
              <p>The page you were looking for doesn&apos;t exist.</p>
              <Link
                href="/"
                className="eyebrow border-ink-950/22 text-ink-600 hover:border-ink-950 hover:text-ink-950 dark:border-ink-50/20 dark:text-ink-300 dark:hover:border-ink-50 rounded-[2px] border px-3 py-1.5 text-[0.7rem] transition-colors dark:hover:text-white"
              >
                Back to Home
              </Link>
            </div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
