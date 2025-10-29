import { type User, type InsertUser, type Profile, type InsertProfile, type SocialLink, type InsertSocialLink } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProfile(): Promise<Profile | undefined>;
  updateProfile(profile: InsertProfile): Promise<Profile>;
  
  getSocialLinks(): Promise<SocialLink[]>;
  createSocialLink(link: InsertSocialLink): Promise<SocialLink>;
  updateSocialLink(id: string, link: Partial<InsertSocialLink>): Promise<SocialLink | undefined>;
  deleteSocialLink(id: string): Promise<boolean>;
  incrementLinkClicks(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private profile: Profile | undefined;
  private socialLinks: Map<string, SocialLink>;

  constructor() {
    this.users = new Map();
    this.socialLinks = new Map();
    
    this.profile = {
      id: randomUUID(),
      name: 'Alex Morgan',
      bio: 'Creative designer & developer sharing ideas about tech, design, and lifestyle',
      avatarUrl: '/generated_images/Professional_profile_picture_placeholder_933c456d.png',
    };

    const defaultLinks: InsertSocialLink[] = [
      { platform: 'Instagram', url: 'https://instagram.com/username', icon: 'fa-brands fa-instagram', order: 0 },
      { platform: 'Twitter', url: 'https://twitter.com/username', icon: 'fa-brands fa-twitter', order: 1 },
      { platform: 'LinkedIn', url: 'https://linkedin.com/in/username', icon: 'fa-brands fa-linkedin', order: 2 },
      { platform: 'GitHub', url: 'https://github.com/username', icon: 'fa-brands fa-github', order: 3 },
      { platform: 'YouTube', url: 'https://youtube.com/@username', icon: 'fa-brands fa-youtube', order: 4 },
      { platform: 'TikTok', url: 'https://tiktok.com/@username', icon: 'fa-brands fa-tiktok', order: 5 },
      { platform: 'Twitch', url: 'https://twitch.tv/username', icon: 'fa-brands fa-twitch', order: 6 },
      { platform: 'Discord', url: 'https://discord.gg/invite', icon: 'fa-brands fa-discord', order: 7 },
    ];

    defaultLinks.forEach(link => {
      const id = randomUUID();
      const socialLink: SocialLink = { 
        id, 
        platform: link.platform, 
        url: link.url, 
        icon: link.icon, 
        order: link.order ?? 0, 
        clicks: 0 
      };
      this.socialLinks.set(id, socialLink);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProfile(): Promise<Profile | undefined> {
    return this.profile;
  }

  async updateProfile(profileData: InsertProfile): Promise<Profile> {
    const id = this.profile?.id || randomUUID();
    this.profile = { 
      id,
      name: profileData.name,
      bio: profileData.bio ?? null,
      avatarUrl: profileData.avatarUrl ?? null,
    };
    return this.profile;
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    return Array.from(this.socialLinks.values()).sort((a, b) => a.order - b.order);
  }

  async createSocialLink(link: InsertSocialLink): Promise<SocialLink> {
    const id = randomUUID();
    const newLink: SocialLink = { 
      id,
      platform: link.platform,
      url: link.url,
      icon: link.icon,
      order: link.order ?? 0,
      clicks: 0 
    };
    this.socialLinks.set(id, newLink);
    return newLink;
  }

  async updateSocialLink(id: string, linkData: Partial<InsertSocialLink>): Promise<SocialLink | undefined> {
    const existing = this.socialLinks.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...linkData };
    this.socialLinks.set(id, updated);
    return updated;
  }

  async deleteSocialLink(id: string): Promise<boolean> {
    return this.socialLinks.delete(id);
  }

  async incrementLinkClicks(id: string): Promise<void> {
    const link = this.socialLinks.get(id);
    if (link) {
      link.clicks += 1;
      this.socialLinks.set(id, link);
    }
  }
}

export const storage = new MemStorage();
