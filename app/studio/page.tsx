import type { Metadata } from "next";
import { Workspace } from "@/components/workspace";

export const metadata: Metadata = {
  title: "工作台 · RawCam 粗糙相机",
};

export default function StudioPage() {
  return <Workspace />;
}
