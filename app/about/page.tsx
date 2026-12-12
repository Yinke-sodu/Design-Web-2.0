import AnimatedContent from "@/components/ui/animated-content";
import { BounceCards } from "@/components/about/bounce-cards";
import { ContactCard } from "@/components/contact/contact-card";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const CARD_IMAGES = [
  { src: "/avatar.png", alt: "Yinke 头像" },
  { src: "/avatar.png", alt: "Yinke 头像" },
  { src: "/avatar.png", alt: "Yinke 头像" },
  { src: "/avatar.png", alt: "Yinke 头像" },
  { src: "/avatar.png", alt: "Yinke 头像" },
  { src: "/avatar.png", alt: "Yinke 头像" },
  { src: "/avatar.png", alt: "Yinke 头像" },
];

export const metadata: Metadata = createMetadata({
  title: "关于",
  description: "关于我、我的背景，以及如何联系我。",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <AnimatedContent distance={60} direction="vertical" duration={0.8} trigger="mount" delay={0.1}>
        <section className="mx-auto w-full max-w-312 pt-16 sm:pt-24">
          <div className="flex w-full items-center justify-center">
            <BounceCards
              images={CARD_IMAGES}
              containerWidth={700}
              containerHeight={560}
              cardSize={200}
              spread={115}
              rotation={12}
              arc={12}
              animationDelay={0.3}
              animationStagger={0.08}
              bounciness={0.65}
              pushDistance={160}
              hoverScale={1.08}
              borderWidth={4}
              borderColor="#ffffff"
              radius={22}
              shadow={true}
            />
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.1}>
        <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              你好，我是 <span className="border-b border-foreground/30 pb-0.5">Yinke</span>。
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.8] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                一名专注于数字产品与体验设计的<strong className="font-semibold text-foreground">设计工程师</strong>，也是一位持续探索 <strong className="font-semibold text-foreground">AI 与新技术</strong> 的实践者。
              </p>
              <p>
                我关注<strong className="font-semibold text-foreground">审美、交互、产品与技术</strong>之间的联系，喜欢从一个想法出发，通过设计、思考与代码，将抽象的概念转化为真实、可用且有温度的产品。
              </p>
              <p>
                在设计中，我重视视觉表达与体验细节，也注重<strong className="font-semibold text-foreground">逻辑、秩序和系统性</strong>。相信好的设计不仅是表面的美感，更是对问题的理解、对细节的判断，以及对整体体验的把握。
              </p>
              <p>
                工作之外，我也喜欢摄影、艺术、音乐与阅读，从不同领域汲取灵感，保持对世界的好奇。
              </p>
              <p className="pt-2 text-[18px] font-medium text-foreground">
                审美让事物更美，判断让设计更准，系统让想法成为现实。
              </p>
            </div>
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.15}>
        <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.2}>
        <ContactCard />
      </AnimatedContent>
      <div className="h-12 sm:h-16" />
    </main>
  );
}
