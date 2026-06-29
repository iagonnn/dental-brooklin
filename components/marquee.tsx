import { ReactNode } from "react";

/** Faixa de rolagem infinita (recria o ticker do template). */
export default function Marquee({
  items,
  className = "",
  speed = 30,
}: {
  items: ReactNode[];
  className?: string;
  speed?: number;
}) {
  const group = (key: string) => (
    <div className="flex shrink-0 items-center" key={key} aria-hidden={key !== "a"}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-[15px] font-medium">{it}</span>
          <span className="select-none opacity-60">✱</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="brk-marquee-track" style={{ animationDuration: `${speed}s` }}>
        {group("a")}
        {group("b")}
      </div>
    </div>
  );
}
