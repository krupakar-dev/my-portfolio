import type { ReactNode } from "react";
import heroBg from "../assets/images/hero-archive-bg.jpg";

export default function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <div
        className="border-b border-[var(--home-border)] bg-cover bg-[position:70%_60%] text-[#e3d3bd]"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(22,20,18,.95), rgba(22,20,18,.45)), url(${heroBg})` }}
      >
        <div className="wrap py-16 md:py-24">
          <h1 className="font-display text-5xl font-medium md:text-7xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-[#cdbda6]">{intro}</p>
        </div>
      </div>
      <div className="wrap py-14 md:py-20">{children}</div>
    </>
  );
}
