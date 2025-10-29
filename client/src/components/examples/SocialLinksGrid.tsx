import SocialLinksGrid from '../SocialLinksGrid';

const mockLinks = [
  {
    id: '1',
    platform: 'Instagram',
    url: 'https://instagram.com/username',
    icon: 'fa-brands fa-instagram',
    order: 0,
    clicks: 0,
  },
  {
    id: '2',
    platform: 'Twitter',
    url: 'https://twitter.com/username',
    icon: 'fa-brands fa-twitter',
    order: 1,
    clicks: 0,
  },
  {
    id: '3',
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/username',
    icon: 'fa-brands fa-linkedin',
    order: 2,
    clicks: 0,
  },
];

export default function SocialLinksGridExample() {
  return (
    <div className="max-w-md mx-auto">
      <SocialLinksGrid
        links={mockLinks}
        onLinkClick={(id) => console.log('Link clicked:', id)}
      />
    </div>
  );
}
