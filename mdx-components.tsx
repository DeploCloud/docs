import defaultMdxComponents from "fumadocs-ui/mdx";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import type { MDXComponents } from "mdx/types";
import { Os } from "@/components/os-icon";
import { CtaCard } from "@/components/cta-card";
import { CtaChevron } from "@/components/cta-chevron";
import { DeployButton } from "@/components/deploy-button";
import { PageBand } from "@/components/page-band";
import { Screenshot } from "@/components/screenshot";
import { type Lang, i18n, localize } from "@/lib/i18n";

const { a: Anchor, Card } = defaultMdxComponents;

export function getMDXComponents(components?: MDXComponents, lang: Lang = i18n.defaultLanguage): MDXComponents {
  // A translation keeps the English links: the language is added here.
  const href = (to?: string) => (to?.startsWith("/") ? localize(lang, to) : to);
  return {
    ...defaultMdxComponents,
    a: (props) => <Anchor {...props} href={href(props.href)} />,
    Card: (props) => <Card {...props} href={href(props.href)} />,
    Accordion,
    Accordions,
    Step,
    Steps,
    Tab,
    Tabs,
    TypeTable,
    Os,
    CtaCard,
    CtaChevron,
    DeployButton,
    PageBand,
    Screenshot,
    ...components,
  };
}
