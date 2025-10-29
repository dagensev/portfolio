import SocialLinkCard from "./SocialLinkCard";
import type { SocialLink } from "@shared/schema";

interface SocialLinksGridProps {
  links: SocialLink[];
  onLinkClick?: (linkId: string) => void;
}

export default function SocialLinksGrid({ links, onLinkClick }: SocialLinksGridProps) {
  const sortedLinks = [...links].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-3 md:space-y-4 w-full">
      {sortedLinks.map((link) => (
        <SocialLinkCard
          key={link.id}
          platform={link.platform}
          url={link.url}
          icon={link.icon}
          onClick={() => onLinkClick?.(link.id)}
        />
      ))}
    </div>
  );
}
