import en from "@/messages/en.json";
import it from "@/messages/it.json";
import es from "@/messages/es.json";
import de from "@/messages/de.json";
import fr from "@/messages/fr.json";
import ptBr from "@/messages/pt-br.json";
import type { Lang } from "@/lib/i18n";

// UI text keyed by its English wording, as fumadocs-ui keys its own: a missing key shows the English.
export const messages: Record<Lang, Record<string, string>> = { en, it, es, de, fr, "pt-br": ptBr };

/** The server-side `t`; client components use `useTranslations()` from @fuma-translate/react. */
export const translator = (lang: Lang) => (text: string) => messages[lang][text] ?? text;
