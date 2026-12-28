import Link from "next/link";
import { SITE } from "@/lib/constants";
import { Logo } from "./logo";

export function SiteFooter() {
  return <footer id="contact" className="border-t border-slate-200 bg-white"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-end"><div className="space-y-3"><Logo/><p className="max-w-md text-sm leading-6 text-slate-500">{SITE.tagline}</p></div><nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm font-medium text-slate-600"><Link href="/#about">About</Link><Link href="/#how-it-works">How it works</Link><Link href="/register">Student registration</Link><Link href="/login">Sign in</Link></nav></div><div className="border-t border-slate-100 px-5 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div></footer>;
}
