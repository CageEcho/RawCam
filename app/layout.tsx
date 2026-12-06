import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RawCam 粗糙相机 · Studio",
  description: "对比商品场景图、查看本地生活档案，并为 TikTok、Pinterest 和 Meta 导出素材。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
