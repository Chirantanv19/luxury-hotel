import { LucideIcon } from 'lucide-react';

export interface ExperienceCard {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface Amenity {
  icon: LucideIcon;
  title: string;
}

export interface Testimonial {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  review: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}