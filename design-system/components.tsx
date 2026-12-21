import type { ComponentProps } from "react";

import Image from "next/image";

export function Brand({ src = "/icon.svg" }: { src?: string }) {
  return (
    <span className="beet-brand">
      {src === "/icon.svg"
        ? (
            <svg aria-hidden="true" className="beet-mark" width="36" height="36" viewBox="0 0 18 18" shapeRendering="crispEdges">
              <path className="beet-leaf-left" fill="#72d5a3" d="M3 1h4v2h2v3H5V4H3z" />
              <path className="beet-leaf-right" fill="#72d5a3" d="M11 0h5v3h-2v2h-4V2h1z" />
              <g className="beet-root">
                <path fill="#ff467e" d="M5 6h9v1h2v5h-2v2h-3v2H9v2H7v-3H5v-2H3v-2H2V8h1V7h2z" />
                <path fill="#ffabbe" d="M5 7h4v1H6v2H4V8h1z" />
                <path fill="#b8205a" d="M14 9h2v3h-2v2h-3v2H9v2H7v-3h2v-2h3v-2h2z" />
              </g>
              <path className="beet-spark" fill="white" opacity="0" d="M12 6h1v2h2v1h-2v2h-1V9h-2V8h2z" />
            </svg>
          )
        : (
            <Image unoptimized alt="" src={src} width={36} height={36} />
          )}
      <span>
        thebeet
        <span>.dev</span>
      </span>
    </span>
  );
}

type Variant = { variant?: "primary" | "secondary" };

export function Action({ variant = "secondary", ...props }: ComponentProps<"a"> & Variant) {
  return <a {...props} className={`beet-button ${variant} ${props.className ?? ""}`} />;
}

export function Button({ variant = "secondary", ...props }: ComponentProps<"button"> & Variant) {
  return <button type="button" {...props} className={`beet-button ${variant} ${props.className ?? ""}`} />;
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`beet-input ${props.className ?? ""}`} />;
}
