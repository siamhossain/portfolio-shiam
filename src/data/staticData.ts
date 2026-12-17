
import AppDevelopment from '../Static/icons/App-Development.png';
import WebDevelopment from '../Static/icons/Web-Development.png';
import eDorpon from '../Static/images/logos/eDorpon.jpg';
import joomShaper from '../Static/images/logos/joomShaper.png';
import radiusTheme from '../Static/images/logos/radiusTheme.png';

import foodymatImg from "../Static/images/projects/foodymat.jpg";
import jobsphereImg from "../Static/images/projects/jobsphere.jpg";
import peopleosImg from "../Static/images/projects/peopleos.jpg";

import antdesignIcon from "../Static/images/Skills/antdesign-original.svg";
import bootstrapIcon from "../Static/images/Skills/bootstrap-original.svg";
import css3Icon from "../Static/images/Skills/css3-original.svg";
import expressIcon from "../Static/images/Skills/express-original.svg";
import figmaIcon from "../Static/images/Skills/figma-original.svg";
import firebaseIcon from "../Static/images/Skills/firebase-original.svg";
import gitIcon from "../Static/images/Skills/git-original.svg";
import githubIcon from "../Static/images/Skills/github-original.svg";
import html5Icon from "../Static/images/Skills/html5-original.svg";
import javascriptIcon from "../Static/images/Skills/javascript-original.svg";
import materialuiIcon from "../Static/images/Skills/materialui-original.svg";
import mongodbIcon from "../Static/images/Skills/mongodb-original.svg";
import mysqlIcon from "../Static/images/Skills/mysql-original.svg";
import nextjsIcon from "../Static/images/Skills/nextjs-original.svg";
import nodejsIcon from "../Static/images/Skills/nodejs-original.svg";
import phpIcon from "../Static/images/Skills/php-original.svg";
import postgresqlIcon from "../Static/images/Skills/postgresql-original.svg";
import postmanIcon from "../Static/images/Skills/postman-original.svg";
import prismaIcon from "../Static/images/Skills/prisma-original.svg";
import reactIcon from "../Static/images/Skills/react-original.svg";
import sassIcon from "../Static/images/Skills/sass-original.svg";
import tailwindIcon from "../Static/images/Skills/tailwindcss-original.svg";
import typescriptIcon from "../Static/images/Skills/typescript-original.svg";
import vercelIcon from "../Static/images/Skills/vercel-original.svg";
import viteIcon from "../Static/images/Skills/vitejs-original.svg";
import vitestIcon from "../Static/images/Skills/vitest-original.svg";
import woocommerceIcon from "../Static/images/Skills/woocommerce-original.svg";
import wordpressIcon from "../Static/images/Skills/wordpress-original.svg";
import zustandIcon from "../Static/images/Skills/zustand-original.svg";

import { StaticData } from './staticData.d';

/*
 * Skill item fields:
 *  - icon:   image path (brand logo)
 *  - fa:     Font Awesome 4 class used when there is no brand logo
 *  - invert: true for black logos so they stay visible in dark mode
 */
const staticData: StaticData = {

    header_section: {
        logo_letter: "S",
    },

    short_introduction: {
        name: "Hello! I'm",
        title: "Shiam Hossain",
        designations: ["Full-Stack Developer", "React & Next.js", "Frontend Engineer"],
        // Badge above the name. Set to "" to hide it.
        open_to_work: "Open to work · Full-time & Remote",
        sub_title: "I build fast, accessible React and Next.js applications — from reusable component libraries to secure, well-tested full-stack products. 5+ years of shipping commercial software.",
    },

    // Numbers shown in the strip under the hero. Edit or remove freely.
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
                        { color: "light-purple", icon: javascriptIcon, title: "JavaScript (ES6+)" },
                        { color: "light-purple", icon: typescriptIcon, title: "TypeScript" },
                        { color: "light-purple", icon: reactIcon, title: "React" },
                        { color: "light-purple", icon: nextjsIcon, invert: true, title: "Next.js" },
                        { color: "light-purple", icon: zustandIcon, title: "Zustand" },
                        { color: "light-purple", icon: reactIcon, title: "Context API" },
                        { color: "light-purple", icon: html5Icon, title: "HTML5" },
                        { color: "light-purple", icon: css3Icon, title: "CSS3" },
                        { color: "light-purple", icon: sassIcon, title: "SCSS" },
                        { color: "light-purple", icon: tailwindIcon, title: "Tailwind CSS" },
                        { color: "light-purple", fa: "fa-cube", title: "Shadcn UI" },
                        { color: "light-purple", icon: materialuiIcon, title: "Material UI" },
                        { color: "light-purple", icon: antdesignIcon, title: "Ant Design" },
                        { color: "light-purple", icon: bootstrapIcon, title: "Bootstrap" },
                    ],
                },
                {
                    key: "backend",
                    initial: false,
                    title: "Backend",
                    items: [
                        { color: "light-purple", icon: nodejsIcon, title: "Node.js" },
                        { color: "light-purple", icon: expressIcon, invert: true, title: "Express.js" },
                        { color: "light-purple", icon: phpIcon, title: "PHP" },
                        { color: "light-purple", fa: "fa-exchange", title: "REST APIs" },
                        { color: "light-purple", fa: "fa-key", title: "JWT" },
                        { color: "light-purple", fa: "fa-lock", title: "Auth.js" },
                        { color: "light-purple", fa: "fa-users", title: "Role-Based Access Control" },
                    ],
                },
                {
                    key: "database",
                    initial: false,
                    title: "Database",
                    items: [
                        { color: "light-purple", icon: postgresqlIcon, title: "PostgreSQL" },
                        { color: "light-purple", icon: prismaIcon, invert: true, title: "Prisma ORM" },
                        { color: "light-purple", icon: mongodbIcon, title: "MongoDB" },
                        { color: "light-purple", icon: mysqlIcon, title: "MySQL" },
                        { color: "light-purple", icon: firebaseIcon, title: "Firebase" },
                    ],
                },
                {
                    key: "testing",
                    initial: false,
                    title: "Testing",
                    items: [
                        { color: "light-purple", icon: vitestIcon, title: "Vitest" },
                        { color: "light-purple", fa: "fa-check-square-o", title: "React Testing Library" },
                        { color: "light-purple", fa: "fa-plug", title: "MSW (Mock Service Worker)" },
                    ],
                },
                {
                    key: "ai-tools",
                    initial: false,
                    title: "AI & Tools",
                    items: [
                        { color: "light-purple", fa: "fa-commenting", title: "OpenAI API" },
                        { color: "light-purple", fa: "fa-star", title: "Gemini API" },
                        { color: "light-purple", fa: "fa-terminal", title: "Prompt Engineering" },
                        { color: "light-purple", fa: "fa-code", title: "Claude Code" },
                        { color: "light-purple", icon: gitIcon, title: "Git" },
                        { color: "light-purple", icon: githubIcon, invert: true, title: "GitHub" },
                        { color: "light-purple", icon: viteIcon, title: "Vite" },
                        { color: "light-purple", icon: postmanIcon, title: "Postman" },
                        { color: "light-purple", icon: figmaIcon, title: "Figma" },
                        { color: "light-purple", icon: vercelIcon, invert: true, title: "Vercel" },
                    ],
                },
                {
                    key: "cms",
                    initial: false,
                    title: "CMS",
                    items: [
                        { color: "light-purple", icon: wordpressIcon, title: "WordPress" },
                        { color: "light-purple", icon: woocommerceIcon, title: "WooCommerce" },
                        { color: "light-purple", fa: "fa-th-large", title: "Elementor" },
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
                icon: null,
                color: "light-green",
            },
            {
                year: "July 2015 - October 2015",
                degree_title: "Training on Mobile Application Development",
                institution: "Basis Institute of Technology and Management (BITM)",
                icon: null,
                color: "light-blue",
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

    service_section: {
        section_title: "My Services",
        sub_title: "From pixel-perfect interfaces to complete, tested web applications — here is how I can help your team or product.",
        data: [
            {
                icon: WebDevelopment,
                title: "Frontend Development",
                description: "Responsive, accessible React and Next.js interfaces built from Figma, with reusable component libraries.",
                button: {
                    title: "Let's Talk",
                    href: "#contact",
                },
            },
            {
                icon: AppDevelopment,
                title: "Full-Stack Web Apps",
                description: "Next.js and Node.js applications with PostgreSQL or MongoDB, REST APIs, authentication and role-based access.",
                button: {
                    title: "Let's Talk",
                    href: "#contact",
                },
            },
            {
                icon: WebDevelopment,
                title: "WordPress & WooCommerce",
                description: "Custom themes, WooCommerce stores and Elementor add-ons, built to marketplace quality standards.",
                button: {
                    title: "Let's Talk",
                    href: "#contact",
                },
            },
            {
                icon: AppDevelopment,
                title: "AI Integration",
                description: "AI assistants and features using the OpenAI and Gemini APIs, with function calling and reliable, deterministic logic.",
                button: {
                    title: "Let's Talk",
                    href: "#contact",
                },
            },
        ]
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

    testimonial_section: {
        section_title: "Testimonial",
        data: [],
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

    blog_section: {
        section_title: "My Blogs",
        sub_title: "",
        data: [],
    },

    footer_section: {
        topCard: {
            title: "Let's Make Something Together",
            subtitle: "Start a Conversation",
            hireButton: {
                title: "Hire Me Now",
                href: "#contact",
            },
        },
        logo_letter: "S",
        description: "Hi, I'm Shiam Hossain, a full-stack developer building fast, reliable web applications with React, Next.js and Node.js. Let's bring your ideas to life.",

        service_links: [
            { href: "#about", title: "About" },
            { href: "#experience", title: "Experience" },
            { href: "#skills", title: "Skills" },
            { href: "#portfolio", title: "Portfolio" },
            { href: "#contact", title: "Contact" },
        ],
        about_links: [
            { href: "#services", title: "Frontend Development" },
            { href: "#services", title: "Full-Stack Web Apps" },
            { href: "#services", title: "WordPress & WooCommerce" },
            { href: "#services", title: "AI Integration" },
        ],
        contact_info: {
            phone: "(+88) 01521 205615",
            email: "shiamhossain1995@gmail.com",
            address: "Dhaka, Bangladesh",
        },
        showSocialIcons: true,
    },

    social_links: {
        linkedin: {
            title: "LinkedIn",
            href: "https://www.linkedin.com/in/shiam-hossain/",
            icon: "fa-linkedin",
        },
        github: {
            title: "GitHub",
            href: "https://github.com/siamhossain",
            icon: "fa-github",
        },
        facebook: {
            title: "Facebook",
            href: "https://www.facebook.com/siam.cse",
            icon: "fa-facebook-f",
        },
        // No Twitter / X account — add it back here if you create one.
    },
};

export { staticData };
