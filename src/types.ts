export interface CourseModule {
  id: string;
  title: string;
  description: string;
  skills: string[];
  iconName: string;
  details: string;
}

export interface HighlightItem {
  id: string;
  text: string;
  description?: string;
  iconName: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  quote: string;
  rating: number;
  role: string;
  location: string;
  initial: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LeadSubmission {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  course: string;
  message: string;
  timestamp: string;
  status: 'New' | 'Interested' | 'Contacted';
}

export interface WhoCanJoinProfile {
  id: string;
  title: string;
  description: string;
  benefit: string;
  iconName: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
