import type { ReactNode } from "react";

export default function RgBox({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="rg-box">
      {title && <h2 style={{ marginTop: 0 }}>{title}</h2>}
      {children}
    </div>
  );
}
