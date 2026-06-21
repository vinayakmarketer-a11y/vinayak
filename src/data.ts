import { 
  CourseModule, 
  HighlightItem, 
  SuccessStory, 
  FaqItem, 
  WhoCanJoinProfile,
  WhyChooseItem 
} from './types';

export const HERO_HIGHLIGHTS: HighlightItem[] = [
  { id: 'h1', text: '100% Practical Training', description: 'Zero boring theory. Focus entirely on hands-on live marketing campaigns.', iconName: 'Flame' },
  { id: 'h2', text: 'Live Client Projects', description: 'Experiment with actual budgets and manage marketing setups for real clients.', iconName: 'Briefcase' },
  { id: 'h3', text: 'Internship Support', description: 'Step directly into professional internships upon completing modules.', iconName: 'Hourglass' },
  { id: 'h4', text: 'Industry Certifications', description: 'Get global certs from Google, Meta, HubSpot, and CyberWise credentials.', iconName: 'Award' },
  { id: 'h5', text: 'Placement Assistance', description: '100% preparation, portfolio design, registry distribution, and resume reviews.', iconName: 'TrendingUp' },
  { id: 'h6', text: 'Freelancing Guidance', description: 'Learn how to secure overseas remote clients and build recurring income stream.', iconName: 'Globe' },
  { id: 'h7', text: 'AI-Powered Marketing Training', description: 'Leverage ChatGPT, Midjourney, and top prompt engineering tools.', iconName: 'Cpu' }
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    description: 'Learn how to rank websites on Google search organically and drive premium business traffic.',
    skills: ['On-Page SEO', 'Technical SEO', 'Keyword Research', 'Google Search Console', 'Backlink Strategy', 'Semrush & Ahrefs'],
    iconName: 'Search',
    details: 'Master both technical page structures and natural optimization tactics. Discover real audit procedures using industry-standard tools to rank local and international sites ahead of major competitors.'
  },
  {
    id: 'google-ads',
    title: 'Google Ads (PPC)',
    description: 'Master paid advertising campaigns, search query targeting, and direct lead generation strategies.',
    skills: ['Search Ads', 'Display Network', 'Video Campaigns', 'Keyword Matching', 'Conversion Tracking', 'Bidding Rules'],
    iconName: 'Target',
    details: 'Understand how paid search algorithms interact. Build budgeting grids, conduct hyper-targeted keyword matching campaigns, and monitor Return on Ad Spend (ROAS) to scale profitable campaigns.'
  },
  {
    id: 'smm',
    title: 'Social Media Marketing',
    description: 'Promote brands effectively and build vibrant digital communities across top social media platforms.',
    skills: ['Organic Growth', 'Community Building', 'Content Calendars', 'Platform Algorithms', 'Influencer Collabs', 'Viral Hook Models'],
    iconName: 'Users',
    details: 'Identify client customer personas. Learn the unique algorithmic parameters that govern Instagram, LinkedIn, and X, so you can structure brand presences that engage audiences and cultivate long-term organic growth.'
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads',
    description: 'Create high-converting Facebook and Instagram advertising structures using detailed targeting parameters.',
    skills: ['Meta Pixel Installation', 'Custom Audiences', 'A/B Testing', 'Lookalike Matching', 'CBO & ABO Setups', 'Creative Ad Formats'],
    iconName: 'Cpu',
    details: 'Leverage Meta\'s extensive machine learning attribution networks. Install tracking pixels, architect reliable conversions-driven buyer paths, and design high-ROI retargeting funnels.'
  },
  {
    id: 'content',
    title: 'Content Marketing',
    description: 'Develop comprehensive asset blueprints that capture audience interest and drive digital conversions.',
    skills: ['Blog Orchestration', 'Copywriting Formulas', 'Lead Magnet Design', 'SEO Content Silos', 'Storytelling Formats', 'Content Auditing'],
    iconName: 'FileText',
    details: 'Write powerful words that sell. Master structures like AIDA and PAS to form conversion-ready blog layouts, lead magnets, whitepapers, and newsletter designs.'
  },
  {
    id: 'email',
    title: 'Email Marketing',
    description: 'Learn email automation pipelines and customer lifecycle nurturing tricks to maximize retention.',
    skills: ['Mailchimp & ActiveCampaign', 'SMTP & Deliverability', 'Email Automation Flow', 'A/B Subject Testing', 'Segmenting Lists', 'Drip Series Setup'],
    iconName: 'Mail',
    details: 'Build email automations that trigger off specific user interactions. Write high-open rate subjects, handle domain setups to avoid spam folders, and organize responsive customer grids.'
  },
  {
    id: 'youtube',
    title: 'YouTube Marketing',
    description: 'Grow popular video broadcast hubs and build premium corporate authority through curated media assets.',
    skills: ['YT Channel Audits', 'Thumbnail Engineering', 'Video CTR Hacks', 'VidiQ Optimization', 'YPP Monetization', 'Shorts Sequencing'],
    iconName: 'Play',
    details: 'Maximize video rank placement within YouTube\'s unique index engines. Design rich visual assets and analyze key audience retention curves to scale channel subscription metrics.'
  },
  {
    id: 'affiliate',
    title: 'Affiliate Marketing',
    description: 'Formulate secure commission-driven channels and construct reliable background income models.',
    skills: ['Amazon Associates', 'ClickBank & CJ Market', 'Niche Review Sites', 'Link Management', 'Traffic Routing', 'Affiliate Disclosures'],
    iconName: 'Percent',
    details: 'Select highly profitable commissions niches. Align search optimization strategies with organic review funnels to maximize earnings.'
  },
  {
    id: 'ai-tools',
    title: 'AI Tools for Marketing',
    description: 'Unleash cutting-edge Gemini and GPT prompt pipelines to skyrocket daily agency output.',
    skills: ['Prompt Engineering', 'Gemini & ChatGPT API', 'AI Copy generation', 'Midjourney Assets', 'AI Video Cloning', 'Automation Bots'],
    iconName: 'Sparkles',
    details: 'Adopt the newest digital marketing superpower. Learn advanced system prompts to speed up copywriting, asset design, keyword lists, and competitive intelligence gathering tenfold.'
  },
  {
    id: 'canva',
    title: 'Canva Graphic Design',
    description: 'Create professional visual assets, high-click banners, and beautiful layout designs.',
    skills: ['Brand Color Rules', 'Typography Pairing', 'Mockup Creation', 'Social Posts', 'Infographic Systems', 'Preset Animation'],
    iconName: 'Palette',
    details: 'Build stunning social banners, sales presentations, and advertising creatives. Master speed tactics, font pairings, and canvas templates that look like high-end visual design assets.'
  },
  {
    id: 'wordpress',
    title: 'WordPress Website Development',
    description: 'Build responsive, SEO-friendly websites without typing a single line of complex syntax.',
    skills: ['Elementor Studio', 'Enabling WooCommerce', 'DNS & Hosting Setups', 'Contact Form Pipelines', 'Theme Customizer', 'Site Migration'],
    iconName: 'Code',
    details: 'Gain full digital autonomy. Setup visual builders, install custom domains, and configure safe payment gateways to construct secure web stores and business landing pages.'
  },
  {
    id: 'analytics',
    title: 'Google Analytics & Reporting',
    description: 'Analyze concrete data points, map user flow actions, and generate client-ready reporting sheets.',
    skills: ['Google Analytics 4 (GA4)', 'GTM (Tag Manager)', 'Custom Events Tracking', 'Looker Studio Graphs', 'Session Recorders', 'ROI Calculation'],
    iconName: 'LineChart',
    details: 'Translate marketing actions into clear financial data. Setup accurate tag events, trace complex multi-channel user journeys, and build intuitive dashboards using Looker Studio.'
  },
  {
    id: 'freelancing',
    title: 'Freelancing Strategies',
    description: 'Acquire high-paying clients globally, scale remote agency efforts, and structure contracts.',
    skills: ['Upwork Profile Hacking', 'Fiverr Gigs Design', 'Cold Outreach Templates', 'Freelance Pricing Math', 'Contract Handshakes', 'Direct Invoice Systems'],
    iconName: 'Briefcase',
    details: 'Break out of local boundaries. Learn our specific cold pitch methods to sell Digital Marketing retainers to overseas clients from the US, UK, and Middle East.'
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'w1',
    title: 'Expert Trainers',
    description: 'Learn directly from active, battle-tested agency professionals who handle accounts every single day.',
    iconName: 'Users'
  },
  {
    id: 'w2',
    title: 'Practical Learning',
    description: 'Skip rigid, outdated textbooks. Spend 100% of your time working inside actual active marketing workspaces.',
    iconName: 'Laptop'
  },
  {
    id: 'w3',
    title: 'Live Campaign Experience',
    description: 'Understand actual budgeting. Run paid campaigns with actual budgets and review real conversion results.',
    iconName: 'Compass'
  },
  {
    id: 'w4',
    title: 'Industry-Oriented Curriculum',
    description: 'Our syllabus is constantly updated in real-time to align with the latest platform algorithm adjustments.',
    iconName: 'BookOpen'
  },
  {
    id: 'w5',
    title: 'Career Support',
    description: 'Dedicated guidance from expert coaches to prepare you for job placements, freelancing, or client acquisition.',
    iconName: 'Rocket'
  },
  {
    id: 'w6',
    title: 'Small Batch Training',
    description: 'Strict limits on batch sizes to ensure personalized attention and top-tier mentorship outcomes.',
    iconName: 'Sliders'
  },
  {
    id: 'w7',
    title: 'Modern Learning Environment',
    description: 'High-speed internet, premium tech resources, and comfortable spaces encouraging design collaboration.',
    iconName: 'Building'
  },
  {
    id: 'w8',
    title: 'Placement Assistance',
    description: 'Direct pipeline connections with top organizations and local Malappuram brands looking to hire marketers.',
    iconName: 'Award'
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 's1',
    name: 'Anjali Ramesh',
    quote: 'The practical sessions and live client projects helped me regain immense confidence and secure my first full-time digital marketing job at an agency in Cochin!',
    rating: 5,
    role: 'Digital Marketing Executive',
    location: 'Perinthalmanna',
    initial: 'AR'
  },
  {
    id: 's2',
    name: 'Faisal K. P.',
    quote: 'Excellent trainers and complete updated practical curriculum. Strongly recommended for anyone completely serious about mastering Meta Ads and Google SEO.',
    rating: 5,
    role: 'Self-Employed Entrepreneur',
    location: 'Malappuram',
    initial: 'FK'
  },
  {
    id: 's3',
    name: 'Muhammed Nihal',
    quote: 'The freelancing guidance is mindblowing! The cold pitching methods helped me start earning high-dollar consulting retainers online while I was still studying!',
    rating: 5,
    role: 'Freelance Ads Consultant',
    location: 'Perinthalmanna',
    initial: 'MN'
  }
];

export const PLACEMENT_CAREER_SUPPORT: string[] = [
  'Resume Building & Review',
  'Interactive Portfolio Development',
  'LinkedIn Profile Optimization',
  'Rigorous Mock Interview Preparation',
  'Guaranteed Internship Opportunities',
  'Direct Local Job Assistance',
  'One-on-One Freelancing Mentorship'
];

export const WHO_CAN_JOIN: WhoCanJoinProfile[] = [
  {
    id: 'students',
    title: 'Students',
    description: 'Build job-ready digital marketing skills and command higher starting pay packages directly after graduating.',
    benefit: 'Stand out from thousands of peers with real agency results in your portfolio.',
    iconName: 'GraduationCap'
  },
  {
    id: 'fresh-graduates',
    title: 'Fresh Graduates',
    description: 'Dramatically upgrade your daily employability index and qualify for premium digital roles across India.',
    benefit: 'Bridge the corporate gap by showcasing real search ads configurations and SEO metrics.',
    iconName: 'BookMarked'
  },
  {
    id: 'job-seekers',
    title: 'Job Seekers',
    description: 'Secure in-demand agency skills and enter Malappuram\'s exploding corporate digital industry.',
    benefit: 'Change career tracks with structured, professional certification.',
    iconName: 'SearchCode'
  },
  {
    id: 'entrepreneurs',
    title: 'Entrepreneurs',
    description: 'Formulate your own digital ads to scale your startup margins without paying expensive consultant margins.',
    benefit: 'Learn where target audiences gather and test landing pages at minimum cost.',
    iconName: 'TrendingUp'
  },
  {
    id: 'business-owners',
    title: 'Business Owners',
    description: 'Harness practical, data-driven local SEO and Meta funnels to continuously generate premium inbound inquiries.',
    benefit: 'Increase direct walk-ins and phone calls directly for your Perinthalmanna business.',
    iconName: 'Building2'
  },
  {
    id: 'freelancers',
    title: 'Freelancers',
    description: 'Dramatically expand your services, build professional proposals, and lock in recurring monthly pay contracts.',
    benefit: 'Earn stable currency by deploying your marketing services to overseas clients.',
    iconName: 'Globe2'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Do I need prior coding or technical marketing experience?',
    answer: 'Absolutely not! Our comprehensive curriculum is crafted fully from the ground up. If you can use a basic browser and possess an eagerness to grow, we will teach you every element block-by-block.'
  },
  {
    id: 'f2',
    question: 'Will I receive an official certificate upon graduation?',
    answer: 'Yes! You will receive an official Digital Marketing Certification from CyberWise Skillsversity. Furthermore, we actively prepare you to pass multiple high-value industry certifications from Google, HubSpot, and Meta.'
  },
  {
    id: 'f3',
    question: 'Is placement assistance actually available?',
    answer: 'Yes, 100%. We provide complete job support, including mock technical interviews, resume layout designs, and direct connections to partner digital agencies in Kerala and the Middle East.'
  },
  {
    id: 'f4',
    question: 'Are practical live-project sessions included in the training?',
    answer: 'Absolutely. We do not support boring theory. Over 80% of our training is active workspace implementation on real websites, setting live campaigns with actual budgets, and analyzing real conversion metrics.'
  },
  {
    id: 'f5',
    question: 'Is this course suitable for active local business owners in Malappuram?',
    answer: 'Yes, heavily! Many of our graduates are local store owners, real estate agents, or retail operators wanting to configure successful Meta and Google Local ads without hiring expensive agencies.'
  }
];
