export interface Project {
    title: string;
    heading: string;
    description: string;
    href: string;
    code?: string;
    image: string;
    video?: string;
    tags: string[];
}

export const projectInfo: Project[] = [
    // FragBasic
    {
        title: "fragbasic.fun",
        heading: "FragBasic",
        description:
            "FragBasic is a searchable FPS gear research catalog. It covers cloth mousepads, glasspads, gaming IEMs, and mouse skates with category-specific profiles for feel, performance, specifications, strengths and weaknesses, availability, and buying notes. A separate PostgreSQL and Drizzle CMS/API manages catalog data, it is not currently connected to public catalog publishing. Ratings and buying notes are editorial summaries, not standardized laboratory measurements.",
        href: "https://fragbasic.fun/",
        code: "https://github.com/Hyperion147/fragbasic",
        image: "/projects/fragbasic.webp",
        tags: ["#nextjs", "#typescript", "#tailwindcss", "#drizzleorm", "#postgresql"],
    },
    // Tubmind
    {
        title: "tubmind.space",
        heading: "Tubmind",
        description:
            "Tubmind is a private idea workspace for capturing rough thoughts, shaping them into structured concepts, and publishing selected ideas for feedback. The historical feature flow includes Google sign-in, private idea capture with ownership-aware sessions, organizing ideas into tubs, tasks and timestamps, public listings with community feedback, and admin moderation with user controls and audit visibility. Built with React, Tailwind CSS, shadcn/ui, React Hook Form, TanStack Query, and Zustand.",
        href: "https://tubmind.space",
        image: "/projects/tubmind.webp",
        tags: ["#react", "#tailwindcss", "#shadcn", "#react-hook-form", "#tanstack-query", "#zustand"],
    },
    // Convergence
    {
        title: "convergence.suryansu.in",
        heading: "Convergence-UI Package",
        description:
            "A dynamic theming engine for modern web applications. Inject OKLCH colors directly into your DOM and transform your UI in real-time. Built on the OKLCH color space for perceptual uniformity. Convergence automatically handles contrast ratios and semantic mapping across your entire application.",
        href: "https://convergence.suryansu.in/",
        code: "https://github.com/Hyperion147/package-convergence",
        image: "/projects/convergence.webp",
        video: "/projects/video/convergence.webm",
        tags: ["#javascript", "#lucide-react", "#shadcn"],
    },
    // Panipat Connect
    {
        title: "panipatconnect.com",
        heading: "Green Panipat Mission",
        description:
            "Panipat Connect is an innovative plantation website where users can add and geotag their plants, fostering a community of nature enthusiasts. The platform features a competitive leaderboard to encourage engagement and an admin dashboard for seamless management. Users can also access a dedicated plant section with downloadable certificates recognizing their contributions and milestones. This project showcases my skills in full-stack development, geolocation integration, and dynamic content generation.",
        href: "https://panipatconnect.com",
        code: "https://github.com/Hyperion147/flora",
        image: "/projects/green.webp",
        video: "/projects/video/plantation.webm",
        tags: ["#react", "#tailwind", "#leaflet", "#shadcn"],
    },
    // Flora
    {
        title: "flora-hcode",
        heading: "Flora",
        description:
            "Flora is an innovative plantation website where users can add and geotag their plants, fostering a community of nature enthusiasts. The platform features a competitive leaderboard to encourage engagement and an admin dashboard for seamless management. Users can also access a dedicated plant section with downloadable certificates recognizing their contributions and milestones. Built a similar production deployment for Municipal Corporation Panipat with 10k+ plants.",
        href: "https://flora-hcode.vercel.app/",
        code: "https://github.com/Hyperion147/flora",
        image: "/projects/flora.webp",
        tags: ["#react", "#tailwind", "#supabase", "#leaflet", "#shadcn"],
    },
    // SSH-18
    {
        title: "ssh-18.vercel.app",
        heading: "ssh-18 hackathon project",
        description:
            "Built a full-stack jewellery e-commerce platform in a 10-hour hackathon. The app features a complete shopping experience — product catalog, cart, wishlist, checkout with live payments, and a user profile with order history. Auth is handled end-to-end with Supabase including Google OAuth, session persistence, and transactional emails via Resend.",
        href: "https://ssh-18.vercel.app/",
        code: "https://github.com/Hyperion147/ssh-18",
        image: "/projects/ssh-18.webp",
        video: "/projects/video/ssh-18.webm",
        tags: ["#nextjs", "#tailwind", "#motion/react", "#supabase"],
    },
    // Todo
    {
        title: "todo-hcode",
        heading: "Todo App",
        description:
            "A feature-rich Todo application designed for seamless task management. Built with React and Tailwind CSS, it offers a sleek with support for multiple themes to suit user preferences. The app integrates Supabase for robust authentication and data storage. Enhanced with GSAP animations, the UI delivers smooth, engaging interactions, while React Hot Toast provides feedback for user actions. Key features include task prioritization, due dates, and descriptions, all wrapped in a minimalist, user-friendly design.",
        href: "https://todo-hcode.vercel.app/",
        code: "https://github.com/Hyperion147/todo-supabase",
        image: "/projects/todo.webp",
        video: "/projects/video/todo.webm",
        tags: ["#react", "#tailwind", "#supabase", "#shadcn"],
    },
    // Blog
    {
        title: "blog.suryansu.in",
        heading: "Blog",
        description:
            "This website is a personal blog built with React and Tailwind CSS, combining modern web development techniques with a clean, responsive design. It offers a seamless reading experience and interactive features to engage visitors. The blog showcases my ability to create intuitive user interfaces while sharing insights and ideas.",
        href: "https://blog.suryansu.in/",
        code: "https://github.com/Hyperion147/blog",
        image: "/projects/blog.webp",
        tags: ["#react", "#tailwind", "#gsap"],
    },
];

export const templateInfo: Project[] = [
    // dashboard
    {
        title: "dashboard-hcode.vercel.app",
        heading: "Dashboard - React",
        description:
            "Template build using react, shadcn, forms, GSAP and motion. This project is mainly to show a workaround example of dashboard I have built as a working person, this includes small parts of all dashboards I have worked on till now. I will keep updating this as my UI skills improve. Treat it as a UI template.",
        href: "https://dashboard-hcode.vercel.app/",
        code: "https://github.com/Hyperion147/dashboard-react",
        image: "/projects/landing-ui/dashboard.webp",
        video: "/projects/video/dashboard.webm",
        tags: ["#react", "#tailwind", "#shadcn", "#gsap", "#motion"],
    },
    // travel
    {
        title: "travel-website.app",
        heading: "Travel Website Template",
        description:
            "Template build using react, shadcn, forms, GSAP and motion. This project is mainly to show a workaround example of dashboard I have built as a working person, this includes small parts of all dashboards I have worked on till now. I will keep updating this as my UI skills improve. Treat it as a UI template.",
        href: "https://travel-hcode.vercel.app/",
        code: "https://github.com/Hyperion147/travel-website",
        image: "/projects/landing-ui/travel.webp",
        video: "/projects/video/travel.webm",
        tags: ["#react", "#tailwind", "#shadcn", "#gsap", "#motion"],
    }
];
