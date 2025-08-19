export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  fullDescription: string;
  price?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  service: string;
  preferredTime: string;
}