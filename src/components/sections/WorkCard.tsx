import { CometCard } from "@/components/ui/comet-card";
import { ExternalLink } from "lucide-react";

interface WorkCardProps {
  title: string;
  category: string;
  imageUrl: string;
  link: string;
}

export function WorkCard({ title, category, imageUrl, link }: WorkCardProps) {
  return (
    <CometCard>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col rounded-2xl border border-border bg-card p-3 transition-colors hover:border-muted-foreground/50"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
          <img
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            alt={title}
            src={imageUrl}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <ExternalLink className="w-8 h-8 text-foreground" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between px-2 pb-2">
          <div>
            <h3 className="text-sm font-medium text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground">{category}</p>
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </a>
    </CometCard>
  );
}
