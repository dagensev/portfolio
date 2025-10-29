import ProfileSection from '../ProfileSection';
import profileImage from '@assets/generated_images/Professional_profile_picture_placeholder_933c456d.png';

export default function ProfileSectionExample() {
  return (
    <ProfileSection
      name="Alex Morgan"
      bio="Creative designer & developer sharing ideas about tech, design, and lifestyle"
      avatarUrl={profileImage}
    />
  );
}
