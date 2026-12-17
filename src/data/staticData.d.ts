export interface LinkItem {
    href?: string,
    title?: string,
}

export interface SocialLink {
    title?: string,
    href?: string,
    /** Font Awesome 4 class, e.g. "fa-github" */
    icon?: string,
}

export interface SkillItem {
    title: string,
    color?: string,
    /** Brand logo image path */
    icon?: string,
    /** Font Awesome 4 class used when there is no brand logo */
    fa?: string,
    /** Invert the logo in dark mode (for black logos) */
    invert?: boolean,
    progress?: string,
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
    header_section: {
        logo_letter: string,
    },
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
            icon: string | null,
            color: string,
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
    service_section: {
        section_title: string,
        sub_title: string,
        data: {
            icon: string,
            title: string,
            description: string,
            button?: LinkItem,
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
    testimonial_section: any,
    contact_section: {
        section_title: string,
        sub_title?: string,
        formspree_id?: string,
        phone: string[],
        email: string[],
        location: string[],
    },
    blog_section: any,

    footer_section: {
        topCard?: {
            title?: string,
            subtitle?: string,
            hireButton?: LinkItem,
        },
        logo_letter?: string,
        description?: string,
        service_links?: LinkItem[],
        about_links?: LinkItem[],
        contact_info?: {
            phone?: string,
            email?: string,
            address?: string,
        },
        showSocialIcons?: boolean,
    },

    social_links: {
        facebook?: SocialLink,
        linkedin?: SocialLink,
        github?: SocialLink,
        twitter?: SocialLink,
        behance?: SocialLink,
    },
}
