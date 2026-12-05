import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "粗糙相机 RawCam",
  description: "把商品放进当地生活场景的演示。全部预设，不调用模型。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
