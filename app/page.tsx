import AnimatedContent from "@/components/ui/animated-content";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "首页",
  description: `欢迎来到 ${siteConfig.name}。${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col gap-2 sm:gap-4">
      <Hero />
      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.1}>
        <Projects withHeadline viewMoreVisible />
      </AnimatedContent>
      <AnimatedContent distance={80} direction="vertical" duration={0.8} delay={0.15}>
        <ContactCard />
      </AnimatedContent>
      <div className="h-12 sm:h-16" />
    </main>
  );
}
