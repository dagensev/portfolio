import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SocialLinkCardProps {
  platform: string;
  url: string;
  icon: string;
  onClick?: () => void;
}

export default function SocialLinkCard({ platform, url, icon, onClick }: SocialLinkCardProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card
      className="p-4 md:p-6 cursor-pointer transition-all duration-200 hover-elevate active-elevate-2 hover:shadow-md hover:-translate-y-0.5"
      onClick={handleClick}
      data-testid={`link-${platform.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center text-foreground">
            <i className={`${icon} text-xl`} />
          </div>
          
          <span className="text-base md:text-lg font-semibold truncate" data-testid={`text-${platform.toLowerCase().replace(/\s+/g, '-')}`}>
            {platform}
          </span>
        </div>
        
        <ArrowUpRight className="w-5 h-5 flex-shrink-0 text-muted-foreground" />
      </div>
    </Card>
  );
}
