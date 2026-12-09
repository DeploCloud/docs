import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { SidebarActiveIndicator } from "@/components/sidebar-active-indicator";
import { TabsActiveIndicator } from "@/components/tabs-active-indicator";
import { SiteFooter } from "@/components/site-footer";
import { asLang } from "@/lib/i18n";

// Above [[...slug]] so the sidebar stays mounted across pages and keeps its scroll.
export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = asLang((await params).lang);
  return (
    <>
      <DocsLayout tree={source.getPageTree(lang)} {...baseOptions()} i18n={false} sidebar={{ collapsible: false }}>
        <SidebarActiveIndicator />
        <TabsActiveIndicator />
        {children}
      </DocsLayout>
      <SiteFooter lang={lang} />
    </>
  );
}
