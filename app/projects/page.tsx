import AnimatedContent from "@/components/ui/animated-content";
import { ContactCard } from "@/components/contact/contact-card";
import { Projects } from "@/components/projects/projects";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "项目",
  description: "精选作品和案例研究。",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <AnimatedContent distance={60} direction="vertical" duration={0.8} trigger="mount" delay={0.1}>
        <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
          <div className="flex flex-col items-center gap-5 text-center">
            <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
              近期作品
            </h1>
            <p className="max-w-[33ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
              实验、合作和我特别自豪的已发布项目。
            </p>
          </div>
        </section>
      </AnimatedContent>
      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.1}>
        <Projects />
      </AnimatedContent>
      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.15}>
        <ContactCard />
      </AnimatedContent>
      <div className="h-12 sm:h-16" />
    </main>
  );
}
