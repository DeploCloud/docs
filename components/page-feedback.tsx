"use client";

import { useState } from "react";
import { useTranslations } from "@fuma-translate/react";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { FeedbackIllustration } from "@/components/feedback-illustration";

export function PageFeedback() {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const t = useTranslations();

  return (
    <div className="tile mt-12 flex items-center gap-3 px-5 py-4 text-fd-card-foreground">
      <FeedbackIllustration className="size-10 shrink-0" />
      {vote === null ? (
        <div className="flex flex-1 flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-fd-muted-foreground">{t("Did this page help you?")}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t("Yes, this page helped")}
              onClick={() => setVote("up")}
              className={buttonVariants({ color: "outline", size: "icon-sm", className: "size-9 rounded-full!" })}
            >
              <ThumbsUp className="size-4" />
            </button>
            <button
              type="button"
              aria-label={t("No, this page didn't help")}
              onClick={() => setVote("down")}
              className={buttonVariants({ color: "outline", size: "icon-sm", className: "size-9 rounded-full!" })}
            >
              <ThumbsDown className="size-4" />
            </button>
          </div>
        </div>
      ) : (
        <p className="text-sm text-fd-muted-foreground">
          {vote === "up"
            ? t("Thanks for the feedback!")
            : t("Thanks, we'll use this to improve the page.")}
        </p>
      )}
    </div>
  );
}
