import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { getLayoutTabs } from "fumadocs-ui/layouts/shared";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { SidebarActiveIndicator } from "@/components/sidebar-active-indicator";
import { SidebarTabs } from "@/components/sidebar-tabs";
import { TabsActiveIndicator } from "@/components/tabs-active-indicator";
import { SiteFooter } from "@/components/site-footer";
import { asLang } from "@/lib/i18n";

// Above [[...slug]] so the sidebar stays mounted across pages and keeps its scroll.
export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = asLang((await params).lang);
  const tree = source.getPageTree(lang);
  const tabs = getLayoutTabs(tree).map(({ title, url }) => ({ title, url }));
  return (
    <>
      <DocsLayout tree={tree} tabs={false} {...baseOptions()} sidebar={{ collapsible: false, banner: <SidebarTabs tabs={tabs} /> }}>
        <SidebarActiveIndicator />
        <TabsActiveIndicator />
        {children}
      </DocsLayout>
      <SiteFooter lang={lang} />
    </>
  );
}
