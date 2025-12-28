import { Wifi, Waves, Sparkles, UtensilsCrossed, Car, Instagram, Facebook, Twitter } from 'lucide-react';
import { ExperienceCard, Amenity, Testimonial, ContactInfo, SocialLink } from './types';

export const EXPERIENCES: ExperienceCard[] = [
  {
    id: 1,
    title: "Presidential Suite",
    description: "Opulent accommodations with panoramic city views and exclusive amenities",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=600&q=80"
  },
  {
    id: 2,
    title: "Executive Lounge",
    description: "Private workspace with premium refreshments and butler service",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80"
  },
  {
    id: 3,
    title: "Infinity Pool",
    description: "Rooftop oasis with breathtaking views and poolside service",
    image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80"
  }
];

export const AMENITIES: Amenity[] = [
  { icon: Wifi, title: "High-Speed WiFi" },
  { icon: Waves, title: "Infinity Pool" },
  { icon: Sparkles, title: "Luxury Spa" },
  { icon: UtensilsCrossed, title: "Fine Dining" },
  { icon: Car, title: "Valet Parking" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Williams",
    avatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    review: "An absolutely stunning experience. The attention to detail and service excellence exceeded all expectations. This is luxury redefined."
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://i.pravatar.cc/150?img=13",
    rating: 5,
    review: "From the moment we arrived, we were treated like royalty. The suite was magnificent and the staff anticipated our every need."
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    review: "The Grand Luminaire sets the gold standard for luxury hotels. Every moment was perfection, and we can't wait to return."
  }
];

export const CONTACT_INFO: ContactInfo = {
  phone: "+1 (555) 123-4567",
  email: "reservations@grandluminaire.com",
  address: "123 Grand Boulevard, Metropolitan City, 10001"
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Instagram", url: "#", icon: Instagram },
  { name: "Facebook", url: "#", icon: Facebook },
  { name: "Twitter", url: "#", icon: Twitter }
];

export const NEARBY_LANDMARKS = [
  "City Center - 5 minutes",
  "International Airport - 20 minutes",
  "Museum District - 10 minutes",
  "Shopping Avenue - 8 minutes"
];