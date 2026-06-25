import { useEffect, useRef, useState } from "react";
import Portfolio from "@/imports/Portfolio/index";

const DESIGN_WIDTH = 1151;
const DESIGN_HEIGHT = 3440;

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      if (!wrapperRef.current) return;
      setScale(wrapperRef.current.clientWidth / DESIGN_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  // Section boundary Y positions in the 1151px design coordinate space
  const dividers = [562, 829, 2281, 2631, 3078];

  return (
    <div ref={wrapperRef} className="w-full" style={{ height: DESIGN_HEIGHT * scale }}>
      <div
        className="origin-top-left relative"
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <Portfolio />
        {/* Divider lines between sections */}
        {dividers.map((top) => (
          <div
            key={top}
            className="absolute left-[24px] right-[24px] pointer-events-none"
            style={{
              top,
              height: "0.8px",
              background: "rgba(26,17,9,0.13)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
