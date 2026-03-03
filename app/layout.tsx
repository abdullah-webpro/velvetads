import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VelvetAds — Premium Adult Classified",
  description: "The world's most exclusive adult classified advertising. 18+ only.",
  robots: "noindex,nofollow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <div className="ambient-bg" aria-hidden>
          <div className="ambient-blob" style={{width:"900px",height:"900px",background:"radial-gradient(circle,rgba(192,57,43,0.18),transparent 68%)",top:"-220px",left:"-200px",opacity:.85}} />
          <div className="ambient-blob" style={{width:"700px",height:"700px",background:"radial-gradient(circle,rgba(201,168,76,0.12),transparent 68%)",top:"38%",right:"-180px",opacity:.9}} />
          <div className="ambient-blob" style={{width:"500px",height:"500px",background:"radial-gradient(circle,rgba(192,57,43,0.1),transparent 68%)",bottom:"-80px",left:"32%",opacity:.8}} />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
