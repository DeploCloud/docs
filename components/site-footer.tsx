import Image from "next/image";
import { basePath } from "@/lib/base-path";
import { SITE, footerBottomLinks, footerColumns, footerLegal, footerTagline, siteUrl, socials } from "@/lib/site";
import { type Lang, localize } from "@/lib/i18n";
import { translator } from "@/lib/messages";
import { GithubBadge } from "@/components/github-badge";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SiteLink } from "@/components/site-link";
import { socialIcons } from "@/components/social-icons";

/** deplo.build's footer, under every docs page. */
export function SiteFooter({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const href = (to: string) =>
    to.startsWith(SITE) ? siteUrl(lang, to.slice(SITE.length)) : to.startsWith("/") ? localize(lang, to) : to;
  return (
    <footer className="mt-16 overflow-x-clip border-t text-white">
      <div className="mx-auto w-full max-w-(--fd-layout-width) px-6 pt-20 md:px-10">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
            <a href={siteUrl(lang, "")} className="interact">
              <Image src={`${basePath}/logo.svg`} alt="Deplo" width={108} height={32} draggable={false} className="h-8 w-auto" />
            </a>
            <p className="max-w-xs leading-[1.75] text-balance text-fd-muted-foreground">{t(footerTagline)}</p>
            <div className="flex items-stretch gap-2">
              <GithubBadge />
              {socials.map(({ platform, label, href }) => {
                const Icon = socialIcons[platform];
                return (
                  <SiteLink
                    key={platform}
                    href={href}
                    aria-label={label}
                    className="interact flex size-10 items-center justify-center rounded-full border border-fd-border"
                  >
                    <Icon className="size-4" />
                  </SiteLink>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:flex md:flex-wrap md:gap-12 lg:gap-16">
            {footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
                <h3 className="text-base font-medium text-white">{t(column.title)}</h3>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <SiteLink
                        href={href(link.href)}
                        className="interact flex items-center justify-center gap-2 text-sm text-fd-muted-foreground hover:text-white md:justify-start"
                      >
                        {t(link.label)}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-fd-muted-foreground md:flex-row">
          <span className="text-center text-balance md:text-left">{t(footerLegal)}</span>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {footerBottomLinks.map((link) => (
              <SiteLink key={link.label} href={href(link.href)} className="interact hover:text-white">
                {t(link.label)}
              </SiteLink>
            ))}
            <div>
              <LanguageSwitcher base={basePath} />
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-10 overflow-hidden">
        <Image
          src={`${basePath}/footer_logo.svg`}
          alt=""
          aria-hidden
          width={1727}
          height={350}
          draggable={false}
          data-footer-mark=""
          className="h-auto w-full select-none"
        />
      </div>
    </footer>
  );
}
