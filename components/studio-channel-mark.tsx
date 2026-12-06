import { Infinity as InfinityIcon, Music2, Pin } from "lucide-react";
import type { ChannelKey } from "@/lib/types";

const icons = { tiktok: Music2, pinterest: Pin, meta: InfinityIcon };

export function StudioChannelMark({ channel }: { channel: ChannelKey }) {
  const Icon = icons[channel];
  return (
    <span className="studio-channel-mark" data-channel={channel} aria-hidden="true">
      <Icon size={12} strokeWidth={2.5} />
    </span>
  );
}
