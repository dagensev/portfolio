import { useState } from 'react';
import ProfileSection from '@/components/ProfileSection';
import SocialLinksGrid from '@/components/SocialLinksGrid';
import ThemeToggle from '@/components/ThemeToggle';
import GradientBackground from '@/components/GradientBackground';
import type { Profile, SocialLink } from '@shared/schema';
import profileImage from '/DagenSeverson.png';

const staticProfile: Profile = {
    id: '1',
    name: 'Dagen Severson',
    bio: 'Software developer specializing in JavaScript, React, Node.js, and MySQL. Passionate about continuous learning and problem-solving.',
    avatarUrl: profileImage,
};

const staticSocialLinks: SocialLink[] = [
    {
        id: '1',
        platform: 'LinkedIn',
        url: 'https://www.linkedin.com/in/dagen-severson-070b08208',
        icon: 'fa-brands fa-linkedin',
        order: 1,
        clicks: 0,
    },
    {
        id: '2',
        platform: 'GitHub',
        url: 'https://github.com/dagensev',
        icon: 'fa-brands fa-github',
        order: 2,
        clicks: 0,
    },
    {
        id: '3',
        platform: 'Email',
        url: 'mailto:dagensev@gmail.com',
        icon: 'fa-solid fa-envelope',
        order: 3,
        clicks: 0,
    },
];

export default function Home() {
    const [socialLinks, setSocialLinks] = useState<SocialLink[]>(staticSocialLinks);

    const handleLinkClick = (linkId: string) => {
        setSocialLinks((links) => links.map((link) => (link.id === linkId ? { ...link, clicks: link.clicks + 1 } : link)));
    };

    return (
        <div className='min-h-screen relative'>
            <GradientBackground />

            <div className='absolute top-4 right-4 md:top-6 md:right-6 z-10'>
                <ThemeToggle />
            </div>

            <div className='relative z-0 max-w-md mx-auto px-6 md:px-8 py-12 md:py-16'>
                <ProfileSection name={staticProfile.name} bio={staticProfile.bio || ''} avatarUrl={staticProfile.avatarUrl || ''} />

                <SocialLinksGrid links={socialLinks} onLinkClick={handleLinkClick} />

                <footer className='mt-12 md:mt-16 text-center'>
                    <p className='text-xs md:text-sm text-muted-foreground'>Made with care</p>
                </footer>
            </div>
        </div>
    );
}
