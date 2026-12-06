import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RawCam 粗糙相机 · 让海外用户相信你的商品图",
  description: "把出海商家的商品放进当地人家里的真实手机照片里：场景细节来自知乎海外用户的真实经验，自动检查商品保真与文化风险。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
