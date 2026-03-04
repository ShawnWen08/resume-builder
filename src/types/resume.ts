export interface ResumeConfig {
    templateId: 'modern' | 'academic' | 'classic' | 'creative';
    themeColor: string;
    fontSize: 'small' | 'medium' | 'large';
}

export interface PersonalInfo {
    name: string;
    jobTitle: string;
    phone: string;
    email: string;
    location: string;
    website?: string;
    avatar?: string;
    summary?: string;
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    major: string;
    startDate: string;
    endDate: string;
    gpa?: string;
    description?: string;
}

export interface WorkExperience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string[];
}

export interface ProjectExperience {
    id: string;
    name: string;
    role: string;
    startDate: string;
    endDate: string;
    url?: string;
    description: string[];
}

export interface SkillGroup {
    id: string;
    category: string;
    items: string[];
}

export interface ResearchPublication {
    id: string;
    title: string;
    publisher: string;
    date: string;
    authors: string;
    url?: string;
    description?: string;
}

export interface ResumeData {
    config: ResumeConfig;
    personalInfo: PersonalInfo;
    education: Education[];
    workExperience: WorkExperience[];
    projects: ProjectExperience[];
    skills: SkillGroup[];
    researchAndPublications: ResearchPublication[];
}
