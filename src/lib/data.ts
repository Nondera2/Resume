import { Github, Linkedin, Mail, FileText } from "lucide-react";

export const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Activities", href: "#activities" },
];


export const personalData = {
    name: "Pannathon Samapong",
    role: "Economics & Investment Student",
    subRole: "Financial Analysis | AI Automation | Vibe Coding",
    email: "pannathon.sama@gmail.com",
    phone: "082-202-3273",
    location: "Bangkok, Thailand",
    objective: "To position myself as a finance & economics student with strong analytical thinking, technology adaptability, vibe coding skills, and AI automation capability.",
    socials: [
        {
            name: "Email",
            icon: Mail,
            url: "mailto:pannathon.sama@gmail.com",
        },
        {
            name: "LinkedIn",
            icon: Linkedin,
            url: "https://www.linkedin.com/in/pannatong-samanpong-91131a1a0/",
        }
    ]
};

export const aboutData = {
    summary: "I am a senior Economics and Investment student at Bangkok University with a GPA of 3.91. My passion lies at the intersection of finance and technology. I leverage AI tools and 'vibe coding' to automate workflows and enhance financial analysis, making me a distinct asset in modern FinTech and investment roles.",
    details: [
        "Economics & Investment background with strong academic performance.",
        "Passion for finance, investing, and financial decision-making.",
        "Interest in technology, AI, and automation applied to finance.",
        "Strong adaptability and continuous learning mindset."
    ]
};

export const educationData = [
    {
        institution: "Bangkok University",
        degree: "Bachelor’s Degree in Economics and Investment",
        year: "2022 – Present",
        gpa: "3.91",
        description: "Expected Internship Period: Jan 10, 2026 – May 10, 2025"
    },
    {
        institution: "Ayutthaya Wittayalai School",
        degree: "High School",
        year: "2019 – 2021",
        gpa: "3.25",
        description: ""
    }
];

export const experienceData = [
    {
        role: "Part-Time Take Out Waiter",
        company: "Central Embassy Eathai",
        year: "Mar 2024",
        details: [
            "Communicated in English with international customers.",
            "Developed interpersonal and communication skills.",
            "Worked effectively under pressure."
        ]
    }
];

export const activitiesData = [
    {
        title: "Produced short financial videos for TISCO Bank (Shortlisted, Certificate of Recognition).",
        image: null
    },
    {
        title: "Attended investment & financial literacy sessions (TISCO Bank).",
        image: "/tisco-certificate.png"
    },
    {
        title: "Participated in Finansia one-month trading competition (simulated real market).",
        image: null
    },
    {
        title: "Insurance Management Seminar by CFP.",
        image: null
    },
    {
        title: "Seminar with Head Coach & Co-Founder of Finnomena (FinTech & investment trends).",
        image: null
    },
    {
        title: "Long-term Portfolio Strategy Workshop by Sawakami (designed portfolio with CFA feedback).",
        image: null
    }
];

export const skillsData = {
    financial: [
        "Investment Analysis",
        "Portfolio Management (Basic–Intermediate)",
        "Risk Assessment",
        "Financial Decision-Making",
        "Long-term Investment Strategy"
    ],
    technical: [
        "Microsoft Excel (Excellent)",
        "Microsoft Word (Good)",
        "Microsoft PowerPoint (Good)"
    ],
    vibeCoding: [
        "AI-Assisted Coding (Cursor, v0)",
        "Prompt Engineering",
        "Workflow Automation",
        "AI for Financial Research",
        "Basic HTML/CSS/JS Logic"
    ],
    soft: [
        "Communication",
        "Teamwork",
        "Problem-Solving",
        "Time Management",
        "Attention to Detail"
    ]
};
