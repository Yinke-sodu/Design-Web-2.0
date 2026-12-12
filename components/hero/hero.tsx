import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import Lanyard from "./lanyard.jsx";
import { FadeIn } from "@/components/ui/motion-primitives";

const PORTRAIT_SRC = "/avatar.png";

export function Hero(): ReactNode {
  return (
    <section className="relative h-[70vh] w-full overflow-hidden">
      {/* Lanyard 全屏铺满，保持与之前完全一致 */}
      <div className="pointer-events-auto absolute inset-0 z-0 block h-full w-full">
        <Lanyard
          frontImage={PORTRAIT_SRC}
          backImage={PORTRAIT_SRC}
          style={{}}
          orientation="portrait"
          size={0.55}
          anchor="right"
          strapLength={0.35}
          strapColor="#1a1a1a"
          strapImage={undefined as unknown as string}
          metal="silver"
          cornerRadius={0.35}
          finish="matte"
          breeze={0.35}
          damping={0.5}
          gravity={0.9}
          interactive={true}
          intro={true}
        />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-275 items-center px-6 sm:px-10">
        <FadeIn className="pointer-events-auto flex max-w-[48rem] flex-col items-start gap-10 text-left">
          {/* 第一行：Yinke + 职业标签 水平排列 */}
          <div className="flex items-center gap-6 text-[20px] font-[330] leading-[26.5px] tracking-tight text-foreground/60">
            <span>Yinke</span>
            <span>设计工程师·AI 探索者</span>
          </div>

          {/* 大标题：两行字重不同 */}
          <div className="flex flex-col gap-4">
            <h1 className="text-[68px] font-[250] leading-[68px] tracking-tight text-foreground">
              生命终将逝去
            </h1>
            <h1 className="text-[68px] font-[630] leading-[68px] tracking-tight text-foreground">
              让爱与艺术永存
            </h1>
          </div>

          {/* 副标题 */}
          <p className="max-w-[40ch] text-[20px] font-[330] leading-[26.5px] tracking-tight text-foreground/60">
            以美为始，以判断为尺，以系统为序。
          </p>

          <HeroCtas />
        </FadeIn>
      </div>
    </section>
  );
}
