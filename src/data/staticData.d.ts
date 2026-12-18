export interface SocialLink {
    title?: string,
    href?: string,
}

export type SkillSymbol =
    | "Box" | "ArrowLeftRight" | "KeyRound" | "Lock" | "Users" | "SquareCheck"
    | "Plug" | "MessageSquare" | "Star" | "Terminal" | "Code" | "LayoutGrid";

export interface SkillItem {
    title: string,
    /** Brand logo image path */
    icon?: string,
    /** Lucide icon used when there is no brand logo */
    symbol?: SkillSymbol,
    /** Invert the logo in dark mode (for black logos) */
    invert?: boolean,
}

export interface ProjectItem {
    name: string,
    description: string,
    image?: string,
    githubLink?: string,
    portfolioLink?: string,
    technologies?: { name: string }[],
}

export interface StaticData {
    short_introduction: {
        name: string,
        title: string,
        designations: string[],
        open_to_work?: string,
        sub_title: string,
    },
    stats_section: {
        value: string,
        label: string,
    }[],
    about_section: {
        section_title: string,
        description: string,
    },
    skills: {
        section_title: string,
        data: {
            categories: {
                key: string,
                initial: boolean,
                title: string,
                items: SkillItem[],
            }[],
        },
    },
    education_section: {
        section_title: string,
        data: {
            year: string,
            degree_title: string,
            institution: string,
        }[],
    },
    experience_section: {
        section_title?: string,
        sub_title: string,
        data: {
            year?: string,
            title?: string,
            designation?: string,
            highlights?: string[],
            logo?: string
        }[],
    },
    portfolio_section: {
        section_title: string,
        data: {
            categories: {
                key: string,
                initial: boolean,
                title: string,
                items: ProjectItem[],
            }[],
        },
    },
    achievements_section: {
        section_title: string,
        data: string[],
    },
    contact_section: {
        section_title: string,
        sub_title?: string,
        formspree_id?: string,
        phone: string[],
        email: string[],
        location: string[],
    },

    social_links: {
        facebook?: SocialLink,
        linkedin?: SocialLink,
        github?: SocialLink,
        twitter?: SocialLink,
        behance?: SocialLink,
    },
}
