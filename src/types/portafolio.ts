export interface skill {
    name: string;
    icon?: string;
    category: 'DevOps' | 'Frontend' | 'AI' | 'Tools';
}

export interface project {
    name: string;
    description: string;
    techStack: string[];
    image: string;
    githubUrl?: string;
    liveUrl?: string;
}

export interface profileData {
    name: string;
    role: string;
    bio: string;
    skills: skill[];
    projects: project[];
}

