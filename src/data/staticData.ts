
import { StaticData } from './staticData.d';

const eDorpon = "/images/logos/eDorpon.jpg";
const joomShaper = "/images/logos/joomShaper.png";
const radiusTheme = "/images/logos/radiusTheme.png";
const foodymatImg = "/images/projects/foodymat.jpg";
const jobsphereImg = "/images/projects/jobsphere.jpg";
const peopleosImg = "/images/projects/peopleos.jpg";
const antdesignIcon = "/images/skills/antdesign-original.svg";
const bootstrapIcon = "/images/skills/bootstrap-original.svg";
const css3Icon = "/images/skills/css3-original.svg";
const expressIcon = "/images/skills/express-original.svg";
const figmaIcon = "/images/skills/figma-original.svg";
const firebaseIcon = "/images/skills/firebase-original.svg";
const gitIcon = "/images/skills/git-original.svg";
const githubIcon = "/images/skills/github-original.svg";
const html5Icon = "/images/skills/html5-original.svg";
const javascriptIcon = "/images/skills/javascript-original.svg";
const materialuiIcon = "/images/skills/materialui-original.svg";
const mongodbIcon = "/images/skills/mongodb-original.svg";
const mysqlIcon = "/images/skills/mysql-original.svg";
const nextjsIcon = "/images/skills/nextjs-original.svg";
const nodejsIcon = "/images/skills/nodejs-original.svg";
const phpIcon = "/images/skills/php-original.svg";
const postgresqlIcon = "/images/skills/postgresql-original.svg";
const postmanIcon = "/images/skills/postman-original.svg";
const prismaIcon = "/images/skills/prisma-original.svg";
const reactIcon = "/images/skills/react-original.svg";
const sassIcon = "/images/skills/sass-original.svg";
const tailwindIcon = "/images/skills/tailwindcss-original.svg";
const typescriptIcon = "/images/skills/typescript-original.svg";
const vercelIcon = "/images/skills/vercel-original.svg";
const viteIcon = "/images/skills/vitejs-original.svg";
const vitestIcon = "/images/skills/vitest-original.svg";
const woocommerceIcon = "/images/skills/woocommerce-original.svg";
const wordpressIcon = "/images/skills/wordpress-original.svg";
const zustandIcon = "/images/skills/zustand-original.svg";

/*
 * Skill item fields:
 *  - icon:   image path (brand logo)
 *  - symbol: Lucide icon name used when there is no brand logo (see SkillIcon.tsx)
 *  - invert: true for black logos so they stay visible in dark mode
 */
const staticData: StaticData = {

    short_introduction: {
        name: "Hello! I'm",
        title: "Shiam Hossain",
        designations: ["Full-Stack Developer", "React & Next.js", "Frontend Engineer"],
        // Badge in the sidebar. Set to "" to hide it.
        open_to_work: "Open to work · Full-time & Remote",
        sub_title: "I build fast, accessible React and Next.js applications — from reusable component libraries to secure, well-tested full-stack products. 5+ years of shipping commercial software.",
    },

    // Numbers shown as stat tiles on the Overview page. Edit or remove freely.
    stats_section: [
        { value: "5+", label: "Years of experience" },
        { value: "10+", label: "Commercial products shipped" },
        { value: "3", label: "Full-stack apps live" },
        { value: "110", label: "Automated tests in one project" },
    ],

    about_section: {
        section_title: "About Me",
        description: "I'm Shiam Hossain, a Full-Stack Developer from Dhaka, Bangladesh with 5+ years of professional experience. I started as a frontend engineer and spent over three years at RadiusTheme turning Figma designs into responsive React interfaces, building a reusable component library shared across products, and contributing to 10+ commercial WordPress products sold on Envato Marketplace.<br><br>Today I work across the whole stack with TypeScript, React, Next.js, Node.js, PostgreSQL and Prisma — designing schemas and REST APIs, implementing authentication with role-based access control, and backing business logic with automated tests (Vitest, React Testing Library, MSW). I also build AI-powered features with the OpenAI and Gemini APIs, keeping critical logic deterministic and testable.<br><br>I care about clean, maintainable code, performance and accessibility — and about shipping features on schedule together with designers and backend teams.",
    },

    skills: {
        section_title: "My Skills",
        data: {
            categories: [
                {
                    key: "frontend",
                    initial: true,
                    title: "Frontend",
                    items: [
                        { icon: javascriptIcon, title: "JavaScript (ES6+)" },
                        { icon: typescriptIcon, title: "TypeScript" },
                        { icon: reactIcon, title: "React" },
                        { icon: nextjsIcon, invert: true, title: "Next.js" },
                        { icon: zustandIcon, title: "Zustand" },
                        { icon: reactIcon, title: "Context API" },
                        { icon: html5Icon, title: "HTML5" },
                        { icon: css3Icon, title: "CSS3" },
                        { icon: sassIcon, title: "SCSS" },
                        { icon: tailwindIcon, title: "Tailwind CSS" },
                        { symbol: "Box", title: "Shadcn UI" },
                        { icon: materialuiIcon, title: "Material UI" },
                        { icon: antdesignIcon, title: "Ant Design" },
                        { icon: bootstrapIcon, title: "Bootstrap" },
                    ],
                },
                {
                    key: "backend",
                    initial: false,
                    title: "Backend",
                    items: [
                        { icon: nodejsIcon, title: "Node.js" },
                        { icon: expressIcon, invert: true, title: "Express.js" },
                        { icon: phpIcon, title: "PHP" },
                        { symbol: "ArrowLeftRight", title: "REST APIs" },
                        { symbol: "KeyRound", title: "JWT" },
                        { symbol: "Lock", title: "Auth.js" },
                        { symbol: "Users", title: "Role-Based Access Control" },
                    ],
                },
                {
                    key: "database",
                    initial: false,
                    title: "Database",
                    items: [
                        { icon: postgresqlIcon, title: "PostgreSQL" },
                        { icon: prismaIcon, invert: true, title: "Prisma ORM" },
                        { icon: mongodbIcon, title: "MongoDB" },
                        { icon: mysqlIcon, title: "MySQL" },
                        { icon: firebaseIcon, title: "Firebase" },
                    ],
                },
                {
                    key: "testing",
                    initial: false,
                    title: "Testing",
                    items: [
                        { icon: vitestIcon, title: "Vitest" },
                        { symbol: "SquareCheck", title: "React Testing Library" },
                        { symbol: "Plug", title: "MSW (Mock Service Worker)" },
                    ],
                },
                {
                    key: "ai-tools",
                    initial: false,
                    title: "AI & Tools",
                    items: [
                        { symbol: "MessageSquare", title: "OpenAI API" },
                        { symbol: "Star", title: "Gemini API" },
                        { symbol: "Terminal", title: "Prompt Engineering" },
                        { symbol: "Code", title: "Claude Code" },
                        { icon: gitIcon, title: "Git" },
                        { icon: githubIcon, invert: true, title: "GitHub" },
                        { icon: viteIcon, title: "Vite" },
                        { icon: postmanIcon, title: "Postman" },
                        { icon: figmaIcon, title: "Figma" },
                        { icon: vercelIcon, invert: true, title: "Vercel" },
                    ],
                },
                {
                    key: "cms",
                    initial: false,
                    title: "CMS",
                    items: [
                        { icon: wordpressIcon, title: "WordPress" },
                        { icon: woocommerceIcon, title: "WooCommerce" },
                        { symbol: "LayoutGrid", title: "Elementor" },
                    ],
                },
            ],
        }
    },

    education_section: {
        section_title: "Education",
        data: [
            {
                year: "February 2013 - March 2017",
                degree_title: "BSc. in Computer Science and Engineering",
                institution: "City University (Bangladesh)",
            },
            {
                year: "July 2015 - October 2015",
                degree_title: "Training on Mobile Application Development",
                institution: "Basis Institute of Technology and Management (BITM)",
            },
        ],
    },

    experience_section: {
        section_title: "Experience",
        sub_title: "",
        data: [
            {
                year: "Oct 2022 - Jan 2026",
                title: "RadiusTheme",
                designation: "Frontend Developer",
                highlights: [
                    "Delivered responsive React interfaces from Figma, building a reusable component library shared across products.",
                    "Developed and contributed to 10+ commercial WordPress products sold on Envato Marketplace.",
                    "Built custom Elementor add-ons, enhancing page-building capabilities and improving user adoption.",
                    "Optimized frontend performance, improving page load speed and accessibility compliance.",
                ],
                logo: radiusTheme,
            },
            {
                year: "Jan 2021 - Jun 2022",
                title: "eDorpon",
                designation: "Frontend Software Engineer",
                highlights: [
                    "Built reusable React components that sped up feature development across frontend applications.",
                    "Implemented responsive, cross-browser UIs from PSD/Figma using SCSS, Bootstrap and Material UI.",
                    "Integrated REST APIs with dynamic data binding and state management for real-time content.",
                    "Collaborated with designers and backend developers to ship features on schedule.",
                ],
                logo: eDorpon,
            },
            {
                year: "Jun 2019 - Sep 2019",
                title: "JoomShaper",
                designation: "Software Engineer - Frontend (Intern)",
                highlights: [
                    "Developed templates using Joomla Page Builder and WordPress Composer (Qubely).",
                    "Converted PSD/Zeplin designs to HTML, CSS and JavaScript, fixing design inconsistencies in live templates.",
                ],
                logo: joomShaper,
            },
        ],
    },

    portfolio_section: {
        section_title: "My Portfolio",
        data: {
            categories: [
                {
                    key: "featured",
                    initial: true,
                    title: "Featured",
                    items: [
                        {
                            name: "Smart Order Builder",
                            description: "Rules engine, stock and pricing system with an AI sales assistant. Handles promotions, coupons and VAT with integer arithmetic, shared stock with timed reservations and idempotent cart updates — backed by 110 Vitest/RTL tests. The Gemini assistant uses function calling so prices always come from deterministic code.",
                            githubLink: "https://github.com/siamhossain/smart-order-builder",
                            portfolioLink: "https://smart-order-builder-ivory.vercel.app",
                            technologies: [
                                { name: "React" },
                                { name: "TypeScript" },
                                { name: "Vite" },
                                { name: "MSW" },
                                { name: "Vitest" },
                                { name: "RTL" },
                                { name: "Gemini API" },
                            ]
                        },
                        {
                            name: "PeopleOS",
                            image: peopleosImg,
                            description: "Full-stack HR management system covering employee records, attendance, leave management and an analytics dashboard. Secure auth with role-based access for admins, employees and read-only demo users, a relational PostgreSQL schema with Prisma, and multi-step leave approval workflows.",
                            githubLink: "https://github.com/siamhossain/peopleos",
                            portfolioLink: "https://peopleos-hrm.vercel.app",
                            technologies: [
                                { name: "Next.js" },
                                { name: "TypeScript" },
                                { name: "Tailwind CSS" },
                                { name: "PostgreSQL" },
                                { name: "Prisma" },
                                { name: "Auth.js" },
                            ]
                        },
                        {
                            name: "JobSphere",
                            image: jobsphereImg,
                            description: "Full-stack job board with JWT authentication and role-based authorization for employers, candidates and admins. REST APIs for jobs, applications, categories and featured listings on MongoDB Atlas, plus keyword search and multi-criteria filtering.",
                            githubLink: "https://github.com/siamhossain/jobsphere",
                            portfolioLink: "https://jobsphere-dev.vercel.app",
                            technologies: [
                                { name: "Next.js" },
                                { name: "TypeScript" },
                                { name: "Node.js" },
                                { name: "Express" },
                                { name: "MongoDB" },
                                { name: "JWT" },
                            ]
                        },
                        {
                            name: "Foodymat",
                            image: foodymatImg,
                            description: "Commercial WooCommerce restaurant theme sold on Envato Marketplace through RadiusTheme. Custom product pages, dynamic AJAX filters and fully responsive layouts, kept compatible with Elementor and WooCommerce updates.",
                            portfolioLink: "https://www.radiustheme.com/demo/wordpress/themes/foodymat",
                            technologies: [
                                { name: "WordPress" },
                                { name: "WooCommerce" },
                                { name: "PHP" },
                                { name: "JavaScript" },
                                { name: "SCSS" },
                            ]
                        },
                    ],
                },
                {
                    key: "web",
                    initial: false,
                    title: "Web",
                    items: [
                        {
                            name: "Insureti",
                            description: "Insureti is a comprehensive, responsive WordPress theme developed for the insurance industry (RadiusTheme).",
                            portfolioLink: "https://www.radiustheme.com/demo/wordpress/themes/insureti",
                            technologies: [
                                { name: "WordPress" },
                                { name: "PHP" },
                                { name: "JavaScript" },
                                { name: "SCSS" },
                            ]
                        },
                        {
                            name: "React E-Commerce",
                            description: "React e-commerce website with the ability to add products to the cart, view products and detail information for each product.",
                            githubLink: "https://github.com/siamhossain/react-e-commerce",
                            portfolioLink: "https://siamhossain.github.io/react-e-commerce",
                            technologies: [
                                { name: "React" },
                                { name: "JavaScript" },
                                { name: "Context API" },
                                { name: "CSS" },
                            ]
                        },
                        {
                            name: "Portfolio",
                            description: "This personal portfolio website — built with React, TypeScript and SCSS, with light and dark themes.",
                            githubLink: "https://github.com/siamhossain/portfolio-react",
                            portfolioLink: "https://shiam-hossain.vercel.app",
                            technologies: [
                                { name: "React" },
                                { name: "TypeScript" },
                                { name: "Bootstrap" },
                                { name: "SCSS" },
                            ]
                        },
                    ],
                },
                {
                    key: "templates",
                    initial: false,
                    title: "Templates",
                    items: [
                        {
                            name: "PetsList",
                            description: "Petslist is an outstanding pet listing theme template created for offering pet-related services and pet-related advertisements.",
                            githubLink: "https://github.com/siamhossain/petslist",
                            portfolioLink: "https://siamhossain.github.io/petslist",
                            technologies: [
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "jQuery",
                                },
                                {
                                    name: "Bootstrap",
                                },
                                {
                                    name: "SCSS",
                                },
                            ]
                        },
                        {
                            name: "Indigo Template",
                            description: "Indigo template for all kinds of businesses, corporate firms, and creative agencies. (Associated with JoomShaper)",
                            githubLink: "https://github.com/siamhossain/indigo-template",
                            portfolioLink: "https://siamhossain.github.io/indigo-template",
                            technologies: [
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "jQuery",
                                },
                            ]
                        },
                        {
                            name: "quiklearn",
                            description: "Quiklearn is a Education and learning platform. It is a education institute theme template for online learning websites. ",
                            githubLink: "https://github.com/siamhossain/quiklearn",
                            portfolioLink: "https://siamhossain.github.io/quiklearn",
                            technologies: [
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                                {
                                    name: "SCSS",
                                },
                                {
                                    name: "JavaScript",
                                },
                            ]
                        },
                        {
                            name: "Docfi",
                            description: "Documentation and Knowledge Base theme template designed to streamline the process of organizing documentation.",
                            githubLink: "https://github.com/siamhossain/docfi",
                            portfolioLink: "https://siamhossain.github.io/docfi/",
                            technologies: [
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                                {
                                    name: "SCSS",
                                },
                                {
                                    name: "JavaScript",
                                },
                            ]
                        },
                        {
                            name: "Obitore",
                            description: "Obitore is a fresh and clean funeral home and funeral listing theme template.",
                            githubLink: "https://github.com/siamhossain/memoir",
                            portfolioLink: "https://siamhossain.github.io/memoir",
                            technologies: [
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                                {
                                    name: "SCSS",
                                },
                                {
                                    name: "JavaScript",
                                },
                            ]
                        },
                        {
                            name: "Docfind",
                            description: "Docfind is a doctor listing and details theme template.",
                            githubLink: "https://github.com/siamhossain/docfind",
                            portfolioLink: "https://siamhossain.github.io/docfind",
                            technologies: [
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                                {
                                    name: "SCSS",
                                },
                                {
                                    name: "JavaScript",
                                },
                            ]
                        },
                    ],
                },
                {
                    key: "basic",
                    initial: false,
                    title: "Basic JS",
                    items: [
                        {
                            name: "Todo List",
                            description: "Simple javaScript Todo List",
                            githubLink: "https://github.com/siamhossain/js-todo-list",
                            portfolioLink: "https://siamhossain.github.io/js-todo-list/",
                            technologies: [
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                            ]
                        },
                        {
                            name: "Tic Tac Toe",
                            description: "Tic Tac Toe is a classic two-player game",
                            githubLink: "https://github.com/siamhossain/tic-tac-toe",
                            portfolioLink: "https://siamhossain.github.io/tic-tac-toe/",
                            technologies: [
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                            ]
                        },
                        {
                            name: "Password Generator",
                            description: "Strong and unique password generator.",
                            githubLink: "https://github.com/siamhossain/password-generator/",
                            portfolioLink: "https://siamhossain.github.io/password-generator",
                            technologies: [
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                            ]
                        },
                        {
                            name: "Piano",
                            description: "Basic Notes piano play",
                            githubLink: "https://github.com/siamhossain/js-piano/",
                            portfolioLink: "https://siamhossain.github.io/js-piano/",
                            technologies: [
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                            ]
                        },
                        {
                            name: "Quiz App",
                            description: "Basic vanilla javaScript quiz app",
                            githubLink: "https://github.com/siamhossain/js-quiz-app/",
                            portfolioLink: "https://siamhossain.github.io/js-quiz-app/",
                            technologies: [
                                {
                                    name: "JavaScript",
                                },
                                {
                                    name: "HTML",
                                },
                                {
                                    name: "CSS",
                                },
                            ]
                        },
                    ],
                },
            ],
        }
    },

    achievements_section: {
        section_title: "Achievements",
        data: [
            "Contributed to 10+ commercial products at RadiusTheme, used by customers on marketplaces like ThemeForest.",
            "Selected in the Top 100 at the EATL Prothom Alo Apps Contest, 2015.",
        ],
    },

    contact_section: {
        section_title: "Get in Touch",
        // Create a free form at https://formspree.io and paste its ID here (e.g. "xyzabcd").
        // While empty, the form opens the visitor's email app with the message filled in.
        formspree_id: "",
        sub_title: "Have a role, project or idea in mind? I'd love to hear about it.",
        phone: [
            "(+88) 01521 205615",
        ],
        email: [
            "shiamhossain1995@gmail.com",
        ],
        location: [
            "Dhaka, Bangladesh",
        ],
    },

    social_links: {
        linkedin: {
            title: "LinkedIn",
            href: "https://www.linkedin.com/in/shiam-hossain/",
        },
        github: {
            title: "GitHub",
            href: "https://github.com/siamhossain",
        },
        facebook: {
            title: "Facebook",
            href: "https://www.facebook.com/siam.cse",
        },
        // No Twitter / X account — add it back here if you create one.
    },
};

export { staticData };
