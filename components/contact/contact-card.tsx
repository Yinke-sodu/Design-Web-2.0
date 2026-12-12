"use client";

import { Check, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";

import ReflectiveCard from "./reflective-card";
import { FadeIn } from "@/components/ui/motion-primitives";

const EMAIL = "hello@example.com";

export function ContactCard(): ReactNode {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <FadeIn>
        {/* 横版玻璃卡片 */}
        <ReflectiveCard
          width={100}
          height={320}
          radius={28}
          theme="dark"
          tint="#ffffff"
          metalness={1}
          roughness={0.15}
          blurStrength={5}
          bevel={4}
          style={{ "--rc-width": "100%" }}
        >
          <div className="flex h-full w-full gap-8 p-8 md:gap-10 md:p-10">
            {/* 左半：文案 + CTA */}
            <div className="flex flex-1 flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <h2 className="font-serif text-[1.75rem] font-medium leading-[1.05] tracking-tight text-white sm:text-[2rem]">
                  保持联系
                </h2>
                <p className="max-w-[28ch] text-[15px] leading-[1.45] tracking-tight text-white/60">
                  我很乐意讨论新的项目、创意想法，或成为你愿景的一部分。随时联系我！
                </p>
              </div>

              {/* CTA 按钮 */}
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium !text-neutral-900 transition-colors hover:bg-white/90"
                >
                  {copied ? (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  {copied ? "已复制" : "联系我"}
                </button>
                <Link
                  href="#projects"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:bg-white/15"
                >
                  查看我的作品
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* 右半：书封面 */}
            <div className="flex w-[200px] shrink-0 items-center justify-center">
              <Image
                src="/book-cover.jpg"
                alt="书封面"
                width={160}
                height={160}
                className="block rounded-md shadow-lg"
              />
            </div>
          </div>
        </ReflectiveCard>
      </FadeIn>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  lucideIcon: LucideIcon,
  imageSrc,
}: {
  href: string;
  label: string;
  lucideIcon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  imageSrc?: string;
}): ReactNode {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
      {...props}
    >
      {LucideIcon ? (
        <LucideIcon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      ) : imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          width={14}
          height={14}
          aria-hidden="true"
          className="max-h-[14px] max-w-[14px] object-contain brightness-0 invert"
        />
      ) : null}
    </Link>
  );
}
