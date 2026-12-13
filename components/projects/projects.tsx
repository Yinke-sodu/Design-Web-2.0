"use client";
import {
  ArrowRight,
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
};

const FIGMA_IMAGE = "/images/geak-ai-cards.png";
const FIGMA_RATIO = 1200 / 673;

const PROJECTS: Project[] = [
  {
    id: "loom",
    icon: Sparkles,
    iconLabel: "LOOM",
    title:
      "一款能与你一同思考的 AI 写作伴侣，让你在一个专注的空间中捕捉灵感、编辑和草稿。",
    description:
      "我设计了 Loom——一个专注的写作界面，让想法、编辑和草稿共存，没有聊天式的杂乱干扰。",
    meta: "设计工程师，2024",
    imageRatio: FIGMA_RATIO,
    image: FIGMA_IMAGE,
    imageAlt: "Loom AI 写作伴侣界面",
  },
  {
    id: "atlas",
    icon: Compass,
    iconLabel: "Atlas Studio",
    title: "为创意工作室设计的为期两周的品牌与产品冲刺。",
    description:
      "从身份标识、营销站点到小型产品界面，每一个触点都让人感觉从容自信。",
    meta: "产品与品牌设计师，2025",
    imageRatio: FIGMA_RATIO,
    image: FIGMA_IMAGE,
    imageAlt: "Atlas Studio 品牌与产品冲刺界面",
  },
  {
    id: "rhythm",
    icon: LineChart,
    iconLabel: "Rhythm",
    title: "为独立开发者打造的沉静分析工具。",
    description:
      "每周摘要将原始产品数据转化为简洁的叙述。让你在周日清晨伴着咖啡阅读。",
    meta: "创始人 & 设计师，2024",
    imageRatio: FIGMA_RATIO,
    image: FIGMA_IMAGE,
    imageAlt: "Rhythm 沉静分析界面",
  },
  {
    id: "groove",
    icon: Wand2,
    iconLabel: "Groove",
    title:
      "重新构想音乐学校的预约流程，帮助数千名学生找到合适的课程。",
    description:
      "我主导了课程预约体验的重新设计，将流失率降低了一半，让课程表像日历一样让人愿意打开。",
    meta: "首席设计师，2023",
    imageRatio: FIGMA_RATIO,
    image: FIGMA_IMAGE,
    imageAlt: "Groove 音乐学校预约流程界面",
  },
  {
    id: "fieldnote",
    icon: Layers,
    iconLabel: "Fieldnote",
    title:
      "为想要走出文档、走进真实世界的设计团队打造的口袋式研究工具。",
    description:
      "捕捉语录、标记模式、在一处综合主题。界面尽量简洁，让思考得以发生。",
    meta: "设计工程师，2024",
    imageRatio: FIGMA_RATIO,
    image: FIGMA_IMAGE,
    imageAlt: "Fieldnote 口袋式研究工具界面",
  },
  {
    id: "talkback",
    icon: Bot,
    iconLabel: "Talkback",
    title: "更友好的语言模型对话界面。",
    description:
      "探索 AI 聊天如何摆脱终端感，变得更像和一个好奇的朋友聊天。",
    meta: "独立项目，2025",
    imageRatio: FIGMA_RATIO,
    image: FIGMA_IMAGE,
    imageAlt: "Talkback 更友好的 AI 聊天界面",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section id="projects" className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              我的项目
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              从趣味实验到深思熟虑的系统，看看我引以为傲的已发布作品。
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              查看全部项目
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article
        className="project-card flex cursor-pointer flex-col gap-4 rounded-2xl bg-[#fafafa] p-3 sm:p-3.5"
      >
        <div
          className="project-card__image relative w-full overflow-hidden rounded-lg bg-[#f0f0f0]"
          style={{ aspectRatio: project.imageRatio }}
        >
          {/* 底层：散开的三张卡片 */}
          <div className="project-card__stack">
            <div className="project-card__layer project-card__layer--left">
              <Image
                src="/images/geak/card-2.png"
                alt="GEAK AI 聊天界面"
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-contain p-[3%]"
              />
            </div>
            <div className="project-card__layer project-card__layer--center">
              <Image
                src="/images/geak/card-1.png"
                alt="GEAK AI 管家界面"
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-contain p-[3%]"
                priority={index < 2}
              />
            </div>
            <div className="project-card__layer project-card__layer--right">
              <Image
                src="/images/geak/card-3.png"
                alt="GEAK AI 知识库界面"
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-contain p-[3%]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 px-2 pb-2">
          <h3 className="text-[24px] font-normal leading-[1.33] tracking-tight text-foreground">
            {project.iconLabel}
          </h3>
          <p className="text-[16px] font-normal leading-[1.375] tracking-tight text-foreground/60">
            {project.title}
          </p>
        </div>
      </article>
    </FadeIn>
  );
}
