import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { Lanyard } from "./lanyard";

const PORTRAIT_SRC = "/josh.webp";
const PORTRAIT_HOVER_SRC = "/josh_wave.webp";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pb-24 sm:px-10 sm:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4 pt-44 sm:pt-56">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              你好
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              ，我是 Josh
            </p>

            <h1 className="text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[2.5rem] lg:text-[3.65rem]">
              <span className="block whitespace-nowrap">
                设计工程师 &
              </span>
              <span className="block whitespace-nowrap">AI 爱好者</span>
            </h1>

            <p className="max-w-[34ch] text-[22px] leading-[1.4] tracking-tight text-foreground/65">
              专注于打造宁静、精致、流畅的界面体验。
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="md:col-start-2 md:-mt-56 lg:-mt-44">
            <div className="relative h-[640px] w-full md:h-[720px] md:max-w-105">
              <Lanyard
                frontImage={PORTRAIT_SRC}
                backImage={PORTRAIT_HOVER_SRC}
                finish="glossy"
                metal="silver"
                strapColor="#111111"
                cardColor="#ffffff"
                anchor="center"
                strapLength={0.7}
                size={0.5}
              />
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
