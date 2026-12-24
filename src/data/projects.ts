import { PhoneCall, BookOpen, Newspaper, LucideIcon, Target, Cpu, Layers, Sparkles, Search, ShieldCheck, RefreshCw, Megaphone, Printer, ShoppingBag, Gem, Car, MessageCircle, MapPin, LayoutDashboard, Boxes, Factory, Handshake, Smartphone, FileCheck, Package } from "lucide-react";
import dbrCover from "@/assets/work/databreachrights.webp";
import salcatelCover from "@/assets/work/salcatel.webp";
import sneakerSeekerCover from "@/assets/work/sneaker-seeker.webp";
import diamondDreamsCover from "@/assets/work/diamond-dreams.webp";
import tcwCover from "@/assets/work/tcw.webp";

/** How far an engagement went. Shown on every card so a proposal is never passed off as a launch. */
export type ProjectStage = "Live" | "MVP" | "Prototype" | "Mockup" | "Proposal";

export interface ProjectDetail {
    id: string;
    title: string;
    category: string;
    description: string;
    fullDescription: string;
    liveUrl?: string;
    liveUrlLabel?: string;
    stage?: ProjectStage;
    /** the services (pillar ids in src/components/site/pillars.ts) the work shows: the Portfolio page filters by them */
    pillars: string[];
    /** the client's industry, shown on its Portfolio card */
    industry: string;
    /** Real screenshot of the work, 16:10. */
    cover?: string;
    /** the cover is a brand mark, not a screenshot: shown whole and centred, never in a browser window */
    coverIsMark?: boolean;
    icon: LucideIcon;
    gradient: string;
    tag: string;
    technologies: string[];
    /** the named platforms the work runs on, for the hero's "Built with" line (a platform on the first screen); the first three technologies when left out */
    platforms?: string[];
    features: {
        title: string;
        description: string;
        icon: LucideIcon;
    }[];
    challenge: string;
    solution: string;
    impact: string[];
    images: {
        url: string;
        alt: string;
    }[];
}

export const projects: ProjectDetail[] = [
    {
        id: "databreachrights-news-engine",
        pillars: ["websites", "gtm", "ai", "fde"],
        industry: "Legal services",
        title: "DataBreachRights",
        category: "AI content and marketing automation",
        description: "An automated pipeline that turns breaking data-breach news into original articles, backed by ongoing marketing consulting and autonomous social media marketing.",
        fullDescription: "DataBreachRights.com is a legal-help site for people hit by data breaches, and we run most of its digital side: the WordPress site and theme, a reporting dashboard, an autonomous content pipeline that turns breaking data-breach news into original, SEO-ready articles, ongoing consulting on content and campaign ideation, and autonomous social media marketing that plans, posts, and optimizes itself, all without a human touching a keyboard.",
        liveUrl: "https://databreachrights.com",
        liveUrlLabel: "DataBreachRights.com",
        stage: "Live",
        cover: dbrCover,
        icon: Newspaper,
        gradient: "from-blue-600 to-blue-500",
        tag: "AI / Automation",
        platforms: ["n8n", "WordPress"],
        technologies: ["Workflow automation", "Large language models", "SEO metadata", "CMS publishing", "Social media automation", "Licensed imagery"],
        features: [
            {
                title: "Website and reporting dashboard",
                description: "We look after the WordPress site and its theme, and built the dashboard the team uses to follow its reporting.",
                icon: LayoutDashboard
            },
            {
                title: "Autonomous publishing",
                description: "Monitors breach-related news sources continuously, then drafts and publishes new articles on a recurring schedule with no manual step.",
                icon: RefreshCw
            },
            {
                title: "SEO built in",
                description: "Every article ships with its meta title, description, and focus keyword set automatically before it goes live.",
                icon: Search
            },
            {
                title: "Autonomous social marketing",
                description: "Plans, posts, and optimizes social content on its own, backed by ongoing consulting on ideation and campaign strategy.",
                icon: Megaphone
            },
            {
                title: "Source attribution",
                description: "Each rewritten article credits the original outlet, keeping the content original while reducing plagiarism risk.",
                icon: ShieldCheck
            },
            {
                title: "Self-healing pipeline",
                description: "A dedup ledger tracks what's already published, and failed runs simply retry on the next cycle instead of needing manual cleanup.",
                icon: Layers
            }
        ],
        challenge: "Data-breach coverage moves fast, and staying visible in search and social means publishing a steady stream of original, well-optimized content, far more than a small team can realistically produce by hand every day.",
        solution: "We built a pipeline that pulls breach reports from several news sources, rewrites each as an original, SEO-ready article with its source credited, and publishes it with a licensed image, logged so nothing goes out twice.",
        impact: [
            "Zero manual writing or publishing for new breach coverage",
            "Every article ships SEO-ready with metadata set automatically",
            "No duplicate publishing, enforced by an automatic dedup ledger"
        ],
        images: [
            { url: dbrCover, alt: "DataBreachRights latest breach alerts" }
        ]
    },
    {
        id: "salcatel-printers",
        pillars: ["websites", "gtm"],
        industry: "Manufacturing and print",
        title: "Salcatel Printers",
        category: "B2B website MVP",
        description: "A fast, search-ready website for a 30-year print and packaging house, built to turn procurement searches into quote requests.",
        fullDescription: "Salcatel Printers has produced print and packaging in-house in Matale since 1996, on nine machines of its own, for tea exporters, manufacturers and corporates across Sri Lanka. We built the MVP of its first proper website: a static, search-optimised site with a page for each of six capabilities, an industries guide, a facility page and a quote form, with every fact kept in one editable data file.",
        stage: "MVP",
        cover: salcatelCover,
        icon: Printer,
        gradient: "from-blue-600 to-blue-500",
        tag: "Web / SEO",
        technologies: ["Static site generation", "Technical SEO", "Structured data", "Design system", "Content strategy", "Quote form"],
        features: [
            {
                title: "Six capability pages",
                description: "Offset, packaging, digital, screen printing, design and consultation, each with its own products, process and FAQs.",
                icon: Package
            },
            {
                title: "Built for procurement",
                description: "Industries, machines and quality checks laid out the way a buyer at a manufacturer or exporter checks a supplier.",
                icon: Factory
            },
            {
                title: "Quote requests",
                description: "One form that captures service, quantity and deadline, so every enquiry arrives ready to price.",
                icon: FileCheck
            },
            {
                title: "Search ready",
                description: "Clean URLs, a page per search intent, structured data and a sitemap, mapped to the print searches buyers actually make.",
                icon: Search
            }
        ],
        challenge: "A family printer with three decades on press, nine machines and named national clients had no website that showed it. Buyers searching for packaging or offset printing in Sri Lanka could not find it, or tell it apart from a high-street copy shop.",
        solution: "We wrote a brand and content strategy first, then built a lightweight static site around it: a capability page for every service, an industries guide, a facility page with the machines and quality checks, and a quote form. All copy lives in data files, so the team can update facts without touching layouts.",
        impact: [
            "Six capability pages, each targeting a high-intent print search",
            "Every enquiry captured with service, quantity and deadline",
            "Brand, content strategy and design system documented for the team",
            "Copy editable in one place, with no developer needed"
        ],
        images: [
            { url: salcatelCover, alt: "Salcatel Printers website homepage" }
        ]
    },
    {
        id: "sneaker-seeker",
        pillars: ["websites"],
        industry: "Retail and e-commerce",
        title: "Sneaker Seeker",
        category: "E-commerce storefront and admin",
        description: "A storefront and back office for a Colombo sneaker and streetwear reseller, from product page to inventory to order status.",
        fullDescription: "Sneaker Seeker resells premium sneakers and streetwear from Colombo. We built a working prototype of the whole business on screen: a storefront with shop, product, cart and checkout, customer accounts, and an admin for products, size and colour variants, inventory, orders and promotions, now being connected to a real commerce backend.",
        stage: "Prototype",
        cover: sneakerSeekerCover,
        coverIsMark: true,
        icon: ShoppingBag,
        gradient: "from-blue-600 to-blue-500",
        tag: "E-commerce",
        technologies: ["Headless commerce", "Server rendering", "Admin dashboard", "Image hosting", "White-label theming", "End-to-end testing"],
        features: [
            {
                title: "Full storefront",
                description: "Shop grid, filters, product pages, wishlist, cart and guest checkout, laid out for phones first.",
                icon: Smartphone
            },
            {
                title: "Variant matrix",
                description: "Size, colour, SKU, price and stock per variant, the client's number one ask for running the catalogue.",
                icon: Boxes
            },
            {
                title: "Back office",
                description: "Orders, customers, inventory and promotions in one admin, with order status from pending to delivered.",
                icon: LayoutDashboard
            },
            {
                title: "White-label ready",
                description: "Brand, colours and copy come from one config, so the same build can carry another store.",
                icon: Layers
            }
        ],
        challenge: "The business ran on Instagram and messages. To sell online it needed a real store and, just as much, a way to manage hundreds of size and colour variants without spreadsheets.",
        solution: "We prototyped the storefront and the admin together so the client could click through the whole business before committing, then scoped the smallest version that can take, pay for and fulfil a real order, and began wiring the prototype to a production commerce backend.",
        impact: [
            "Storefront, accounts and admin demoed end to end",
            "Launch MVP scoped to what lets the store take real orders",
            "Product data model mapped onto a production commerce backend",
            "One codebase ready to be re-branded for other retailers"
        ],
        images: [
            { url: sneakerSeekerCover, alt: "Sneaker Seeker brand mark" }
        ]
    },
    {
        id: "diamond-dreams",
        pillars: ["websites", "gtm"],
        industry: "Jewellery",
        title: "Diamond Dreams",
        category: "Website mockup and proposal",
        description: "A brand, wholesale and franchise website concept for a Sri Lankan jeweller known for its Floating Diamond setting.",
        fullDescription: "Diamond Dreams International has made jewellery since 2009, with its own Floating Diamond setting, factories in Sri Lanka and Coimbatore, and buyers across the GCC, Asia, Europe, Australia and the USA. We wrote a website proposal and designed a working homepage mockup that puts the craft at the centre and gives wholesale buyers and prospective franchisees a clear path to enquire.",
        stage: "Mockup",
        cover: diamondDreamsCover,
        icon: Gem,
        gradient: "from-blue-600 to-blue-500",
        tag: "Brand / Web",
        technologies: ["Website proposal", "UX strategy", "Interactive mockup", "Lead capture", "Technical SEO", "Mobile first"],
        features: [
            {
                title: "The craft, up front",
                description: "A hero that cycles through the collections, so the Floating Diamond setting is the first thing a buyer sees.",
                icon: Gem
            },
            {
                title: "Three audiences",
                description: "Separate paths for wholesale and OEM buyers, prospective franchisees and showroom customers.",
                icon: Handshake
            },
            {
                title: "Qualified enquiries",
                description: "Trade and franchise forms that ask for company, country and enquiry type before anyone replies.",
                icon: FileCheck
            },
            {
                title: "Ready for new markets",
                description: "A structure planned for SEO, structured data and later language versions for target markets.",
                icon: Search
            }
        ],
        challenge: "A jeweller with a genuinely distinctive product and an export business needed a site that carried that story to overseas trade buyers, and turned their interest into enquiries the team could act on.",
        solution: "We reviewed the existing site and social presence, wrote a phased proposal with a site map, features and SEO plan, and designed an interactive homepage mockup in the brand's own register: quiet type, the jewellery large, and trade enquiry as the main action.",
        impact: [
            "Full proposal with site map, phases and SEO plan",
            "Interactive homepage mockup at desktop and mobile sizes",
            "Clear enquiry paths for wholesale, franchise and showroom",
            "A list of the photography and facts needed to launch"
        ],
        images: [
            { url: diamondDreamsCover, alt: "Diamond Dreams homepage mockup" }
        ]
    },
    {
        id: "the-car-wash",
        pillars: ["websites", "gtm"],
        industry: "Car care",
        title: "TCW The Car Wash",
        category: "Website proposal",
        description: "A phone-first website plan for a two-branch car care business, built to show it does far more than wash cars.",
        fullDescription: "TCW The Car Wash runs two branches in Dehiwala, open 8am to 10pm, offering everything from a quick wash to coatings, paint, accident and mechanical repairs. We wrote its Phase 1 website proposal: brand strategy, a visual system grown from its own business card, an eight-page site map, a homepage direction and a timeline, with a booking system planned as Phase 2.",
        stage: "Proposal",
        cover: tcwCover,
        icon: Car,
        gradient: "from-blue-600 to-blue-500",
        tag: "Strategy / Web",
        technologies: ["Website proposal", "Brand strategy", "Visual system", "Information architecture", "Mobile first", "WhatsApp enquiries"],
        features: [
            {
                title: "The service ladder",
                description: "Wash, then detailing, then coatings, then paint and repairs, with every page pointing one rung up.",
                icon: Layers
            },
            {
                title: "WhatsApp first",
                description: "Every service page opens WhatsApp with a pre-written message, so the team knows the job before replying.",
                icon: MessageCircle
            },
            {
                title: "Two branches, one brand",
                description: "A page per branch with hours, directions and its own contact, so every visitor reaches the right one.",
                icon: MapPin
            },
            {
                title: "Booking-Ready",
                description: "Structured so an online booking system slots into Phase 2 without a redesign.",
                icon: Smartphone
            }
        ],
        challenge: "The name says wash, but the business also paints, repairs accidents, fixes engines and air conditioning, and sells parts. Most visitors arrive from Instagram on a phone, and none of that depth was visible to them.",
        solution: "We proposed a fast, phone-first site of eight pages plus five service pages that keeps the wash as the front door and makes the rest impossible to miss, in a black, white and single-red system taken from TCW's own branding, with WhatsApp as the main way to get in touch.",
        impact: [
            "Positioning, tone of voice and visual system defined",
            "Eight-page site map with a page per service and branch",
            "Homepage direction sketched for phone and desktop",
            "About five weeks from content in hand to launch"
        ],
        images: [
            { url: tcwCover, alt: "TCW website proposal" }
        ]
    },
    {
        id: "callqa-insight",
        pillars: ["ai"],
        industry: "Customer service",
        title: "CallQA Insight",
        category: "AI customer service QA",
        description: "An AI-driven web platform that analyzes and scores customer service calls.",
        fullDescription: "CallQA Insight checks the quality of every call in a busy contact centre. It transcribes each call, reads it with natural language processing (NLP) and sentiment analysis, and scores it, so managers see every agent's performance, compliance and customer mood without sampling calls by hand.",
        stage: "Live",
        icon: PhoneCall,
        gradient: "from-blue-600 to-blue-500",
        tag: "AI / Analytics",
        platforms: ["React", "OpenAI GPT-4", "Supabase"],
        technologies: ["React", "TypeScript", "Python (FastAPI)", "OpenAI GPT-4", "Whisper v3", "Supabase", "Tailwind CSS"],
        features: [
            {
                title: "Automated scoring",
                description: "AI evaluates every call against custom compliance and quality metrics, providing instant feedback.",
                icon: Target
            },
            {
                title: "Sentiment mapping",
                description: "Visualizes the emotional journey of the customer throughout the conversation to identify pain points.",
                icon: Sparkles
            },
            {
                title: "Real-time alerts",
                description: "Triggers immediate notifications for compliance breaches or high-priority escalations.",
                icon: Cpu
            },
            {
                title: "Trend analytics",
                description: "Heatmaps and performance dashboards showing long-term improvements in CSAT scores.",
                icon: Layers
            }
        ],
        challenge: "Traditional QA teams could only listen to 1-2% of calls manually, leading to missed insights, biased performance reviews, and undetected compliance risks in high-stress financial and healthcare environments.",
        solution: "We built a scalable pipeline that ingests raw audio, applies noise reduction, transcribes using fine-tuned Whisper models, and uses LLMs to perform multi-dimensional scoring based on proprietary call-scripts.",
        impact: [
            "95% reduction in manual QA labor costs",
            "100% coverage of all customer interactions",
            "12% increase in average CSAT within 3 months",
            "Instant identification of training gaps for CSRs"
        ],
        images: [
            { url: "/placeholder.svg", alt: "CallQA Dashboard Overview" },
            { url: "/placeholder.svg", alt: "AI Analysis Detail View" }
        ]
    },
    {
        id: "ai-comic-book",
        pillars: ["ai"],
        industry: "Children's books",
        title: "AI Comic Book",
        category: "AI storybook for kids",
        description: "A playful AI-powered storybook app where children become the main hero.",
        fullDescription: "AI Comic Book makes a child the main character of their own illustrated story. A parent uploads one photo of the child, and face matching with generative AI keeps that child the same character across every page of a range of stories, so reading becomes about them.",
        stage: "Live",
        icon: BookOpen,
        gradient: "from-blue-500 to-blue-400",
        tag: "AI / E-commerce",
        platforms: ["Next.js", "Stable Diffusion XL", "Stripe Connect"],
        technologies: ["Next.js", "Stable Diffusion XL", "FaceSwap API", "Stripe Connect", "React Three Fiber", "Tailwind CSS"],
        features: [
            {
                title: "Character consistency",
                description: "Proprietary AI training ensures the child's likeness remains consistent across different artistic styles.",
                icon: Target
            },
            {
                title: "Interactive storytelling",
                description: "Branching narratives where children can make choices that affect the outcome of their adventure.",
                icon: Sparkles
            },
            {
                title: "Print on demand",
                description: "Seamless integration with global print partners to order high-quality physical copies.",
                icon: Cpu
            },
            {
                title: "AR integration",
                description: "Augmented reality (AR) features that bring the characters to life when viewing the physical book.",
                icon: Layers
            }
        ],
        challenge: "Existing personalized books only changed the name of the character. Creating a book that actually looks like the child required overcoming massive hurdles in AI character consistency and high-resolution rendering for print.",
        solution: "We developed a custom LoRA-based pipeline that trains a temporary model on the user's photo to generate high-fidelity, stylistically consistent images that meet 300 DPI print standards.",
        impact: [
            "Over 50,000 custom stories generated in year one",
            "4.9/5 Average User Rating on App Store",
            "Featured in 'Best Apps for Kids' 2024",
            "70% repeat purchase rate for seasonal story packs"
        ],
        images: [
            { url: "/placeholder.svg", alt: "AI Comic Book Mobile App" },
            { url: "/placeholder.svg", alt: "Personalized Story Preview" }
        ]
    }
];

/* a project's results as the site prints them (CAL-40: the founder confirmed every figure, 2026-12-24); a line naming a
   year is left out, since the site states no dates */
export const shownImpact = (p: ProjectDetail) => p.impact.filter((x) => !/\b(19|20)\d{2}\b/.test(x));
