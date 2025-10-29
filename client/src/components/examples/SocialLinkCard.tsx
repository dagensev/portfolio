import SocialLinkCard from '../SocialLinkCard';

export default function SocialLinkCardExample() {
  return (
    <div className="space-y-3 max-w-md mx-auto">
      <SocialLinkCard
        platform="Instagram"
        url="https://instagram.com"
        icon="fa-brands fa-instagram"
        onClick={() => console.log('Instagram clicked')}
      />
      <SocialLinkCard
        platform="Twitter"
        url="https://twitter.com"
        icon="fa-brands fa-twitter"
        onClick={() => console.log('Twitter clicked')}
      />
    </div>
  );
}
