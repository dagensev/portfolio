import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileSectionProps {
  name: string;
  bio: string;
  avatarUrl: string;
}

export default function ProfileSection({ name, bio, avatarUrl }: ProfileSectionProps) {
  const initials = name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex flex-col items-center text-center mb-8 md:mb-12">
      <Avatar className="w-24 h-24 md:w-28 md:w-28 lg:w-32 lg:h-32 mb-4 shadow-lg">
        <AvatarImage src={avatarUrl} alt={name} />
        <AvatarFallback className="text-2xl font-semibold">{initials}</AvatarFallback>
      </Avatar>
      
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3" data-testid="text-profile-name">
        {name}
      </h1>
      
      {bio && (
        <p className="text-base md:text-lg text-muted-foreground max-w-sm md:max-w-md leading-relaxed" data-testid="text-profile-bio">
          {bio}
        </p>
      )}
    </div>
  );
}
