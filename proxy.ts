import { NextResponse, type NextRequest } from "next/server";
import { i18n, isLang } from "@/lib/i18n";

// fumadocs' createI18nMiddleware sets a cookie, and deplo.build promises its visitors none.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const first = url.pathname.split("/")[1];
  if (first === i18n.defaultLanguage) {
    url.pathname = url.pathname.slice(first.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (isLang(first)) return;
  url.pathname = `/${i18n.defaultLanguage}${url.pathname}`;
  return NextResponse.rewrite(url);
}

// Files (a dot in the path, `.mdx` included), the search API and Next's own routes skip it.
export const config = { matcher: ["/", "/((?!api/|_next/|llms\\.mdx|.*\\.).*)"] };
