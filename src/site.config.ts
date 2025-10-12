import { withBase } from "./utils/helpers";

export type Image = {
    src: string;
    alt?: string;
    caption?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type Hero = {
    eyebrowText?: string;
    title?: string;
    text?: string;
    image?: Image;
    actions?: Link[];
};

export type About = {
    title?: string;
    text?: string;
};

export type Blog = {
    description?: string;
};

export type ContactInfo = {
    title?: string;
    text?: string;
    email?: {
        text?: string;
        href?: string;
        email?: string;
    };
    socialProfiles?: {
        text?: string;
        href?: string;
    }[];
};

export type Subscribe = {
    title?: string;
    text?: string;
    formUrl: string;
};

export type Enquire = {
    title?: string;
    text?: string;
    formUrl: string;
    accessKey: string;
}

export type SiteConfig = {
    website: string;
    logo?: Image;
    title: string;
    description: string;
    image?: Image;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    about?: About;
    contactInfo?: ContactInfo;
    subscribe?: Subscribe;
    blog?: Blog;
    postsPerPage?: number;
    recentPostLimit: number;
    projectsPerPage?: number;
    enquire?: Enquire;
};

const siteConfig: SiteConfig = {
    website: 'https://example.com',
    title: 'Bella Website',
    description: 'A minimal space-inspired personal blog template built with Astro.js and Tailwind CSS, by Siddhesh Thadeshwar',
    image: {
        src: '/space-ahead-preview.jpeg',
        alt: 'Space Ahead ✨ - A minimal space-inspired personal blog template, created by Siddhesh Thadeshwar.'
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: withBase('/')
        },
        // {
        //     text: 'Blog',
        //     href: withBase('/blog')
        // },
        // {
        //     text: 'Tags',
        //     href: withBase('/tags')
        // },
        {
            text: 'About',
            href: withBase('/about')
        },
        {
            text: 'Contact',
            href: withBase('/contact')
        }
    ],
    footerNavLinks: [
        {
            text: 'About',
            href: withBase('/about')
        },
        {
            text: 'Contact',
            href: withBase('/contact')
        }
        // {
        //     text: 'RSS Feed',
        //     href: withBase('/rss.xml')
        // },
        //         {
        //     text: 'Sitemap',
        //     href: withBase('/sitemap-index.xml')
        // }
    ],
    socialLinks: [
        {
            text: 'Dribbble',
            href: 'https://dribbble.com/'
        },
        {
            text: 'Instagram',
            href: 'https://instagram.com/'
        },
        {
            text: 'X/Twitter',
            href: 'https://twitter.com/'
        }
    ],
    hero: {
        // eyebrowText: 'Galaxy of Adventures',
        title: 'About me',
        text: 'I offer psychotherapy for children and young people, helping them explore emotions, build confidence, and develop healthy coping skills. My approach combines talk and play therapy to create a safe and creative space for self-expression. I also support parents in understanding and responding to their child’s emotional needs, providing guidance through challenges such as anxiety, low mood, family transitions, and school pressures.',
        
        image: {
            src: '/assets/images/pixeltrue-space-discovery.svg',
            alt: 'A person sitting at a desk in front of a computer'
        },
        // actions: [
        //     {
        //         text: 'Read Now',
        //         href: withBase('/blog')
        //     },
        //     {
        //         text: 'Subscribe',
        //         href: '#subscribe'
        //     }
        // ]
    },
    about: {
        title: 'About',
        text: 'Hi, I’m Bella, a child psychotherapist dedicated to helping young people understand their emotions, build confidence, and navigate life’s challenges with resilience. \n\nI believe that every child has their own unique way of expressing themselves — sometimes through words, and other times through play, creativity, or silence. My role is to create a safe and supportive space where your child feels truly seen and heard. \nWith a compassionate and gentle approach, I help children explore difficult feelings such as anxiety, sadness, anger, or low self-esteem, while working closely with families to support positive change at home and school. \nI hold a background in child and adolescent psychotherapy and have experience working in both educational and clinical settings. Whether your child is struggling with a recent change, ongoing emotional difficulties, or simply needs someone to talk to, I’m here to help them grow and heal at their own pace.',
    },
    contactInfo: {
        title: 'Contact',
        text: "Hi! Whether you have a question, a suggestion, or just want to share your thoughts, I'm all ears. Feel free to get in touch through any of the methods below:",
        // email: {
        //     text: "Drop me an email and I’ll do my best to respond as soon as possible.",
        //     href: "mailto:example@example.com",
        //     email: "example@example.com"
        // },
        socialProfiles: [
            {
                text: "LinkedIn",
                href: "https://www.linkedin.com/"
            },
            {
                text: "Peerlist",
                href: "https://www.peerlist.io/"
            },
            {
                text: "GitHub",
                href: "https://github.com/"
            }
        ]
    },
    subscribe: {
        title: 'Subscribe to Space Ahead',
        text: 'One update per week. All the latest stories in your inbox.',
        formUrl: '#'
    },
    enquire: {
        formUrl: "https://api.web3forms.com/submit",
        accessKey: "8ef94809-5178-472b-a530-4a93ba13a12b",
        title: "Get in Touch",
        text: "Have a question or enquiry? Send me a message below.",
    },
    blog: {
        description: "Read about my space adventures, explorations and the aliens I've met on my journeys."
    },
    postsPerPage: 2,
    recentPostLimit: 3
};

export default siteConfig;
