import type { Metadata } from "next";
import { lang } from "next/root-params";
import { NotFoundContent } from "@/components/not-found-content";
import { asLang } from "@/lib/i18n";
import { translator } from "@/lib/messages";

const current = async () => asLang(await lang());

export async function generateMetadata(): Promise<Metadata> {
  return { title: "404", description: translator(await current())("The page you are looking for does not exist.") };
}

export default async function NotFound() {
  return <NotFoundContent lang={await current()} />;
}
