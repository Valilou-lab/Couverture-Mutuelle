import type { ReactNode } from "react";
import { ContentHeader } from "@/components/site/ContentHeader";
import { Footer } from "@/components/landing/Footer";

export function ContentPage({
  title,
  intro,
  children,
  wide = false,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <>
      <ContentHeader />
      <main
        className={`mx-auto w-full flex-1 px-4 py-12 sm:px-6 sm:py-16 ${
          wide ? "max-w-6xl" : "max-w-3xl"
        }`}
      >
        <h1 className="text-3xl font-extrabold tracking-[-0.03em] text-[#3b0764] sm:text-4xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            {intro}
          </p>
        ) : null}
        <div className="mt-10">{children}</div>
      </main>
      <Footer />
    </>
  );
}
