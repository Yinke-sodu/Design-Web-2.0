import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "关于",
  description: "关于我、我的背景，以及如何联系我。",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              你好！我是 <span className="border-b border-foreground/30 pb-0.5">Josh Mercer</span>。
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                我是一名 <strong className="font-semibold text-foreground">产品设计师与前端工程师</strong>，热衷于打造直观、以人为本的数字体验。凭借 <strong className="font-semibold text-foreground">视觉工艺</strong> 和 <strong className="font-semibold text-foreground">交互设计</strong> 的背景，我将设计思维与技术执行独特地融合到每一个项目中。
              </p>
              <p>
                我对设计的旅程始于意识到强大工具中好的用户体验是多么稀缺。这促使我将 <strong className="font-semibold text-foreground">以用户为中心的设计</strong> 作为一种心态和手艺——在清晰度、创造力和功能性之间取得平衡。
              </p>
              <p>
                目前我在小型产品团队带领设计工作，为 <strong className="font-semibold text-foreground">创意专业人士</strong> 打造软件。我始终在寻找机会，去 <strong className="font-semibold text-foreground">塑造深思熟虑的界面并构建可扩展的设计系统</strong>。
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
