export interface ResearchData {
    slug: string;
    authors: string[];
    title: string;
    year: number;
    venue: string;
    description: string;
    paperLink?: string;
    codeLink?: string;
    coverImage: string;
    audioSummary?: string;
    pageImageExtension?: 'png' | 'jpg';
    pageCount?: number;
    comingSoon?: boolean;
}

export const researchData: ResearchData[] = [
    {
        slug: 'autose',
        authors: ['Aviral Gupta', 'Arihant Tripathy', 'Ch Pavan Harshit', 'Aneesh Sambu', 'Karthik Vaidhyanathan'],
        title: 'AutoSE: A Local-First Software Engineering Agent for Small Open-Weight Models',
        year: 2027,
        venue: 'ICSE 2027 (Tools & Demos Track)',
        description: 'We built an open-source coding agent for small models running on your own machine. It works within the context window your runtime actually serves, and checks that the work is done instead of taking the model at its word.',
        paperLink: 'https://arxiv.org/abs/2612.41927',
        codeLink: 'https://github.com/AutoSE-Labs/autose',
        coverImage: 'cover.png',
        audioSummary: 'overview.mp3',
        pageCount: 4
    },
    {
        slug: 'full-precision',
        authors: ['Gautham Binu', 'Arihant Tripathy', 'Sona F. Shukoor', 'Arathy S', 'Alvin Dominic Lopez', 'Aneetta Sara Shany', 'Dimple A. Shahjahan', 'Karthik Vaidhyanathan'],
        title: 'Do We Really Need Full Precision? Evaluating Energy-Performance Trade-offs in SLM-based Agentic Systems',
        year: 2027,
        venue: 'CAIN 2027 (Short Paper)',
        description: 'We look at what happens to the energy use and task success of small language model agents when you serve them at lower precision.',
        coverImage: 'cover.png',
        audioSummary: 'overview.mp3',
        comingSoon: true
    },
    {
        slug: 'onnx-host-language-overhead',
        authors: ['Arihant Tripathy', 'Karthik Vaidhyanathan'],
        title: 'Measuring Host Language Overhead in ONNX Inference: An Empirical Study',
        year: 2027,
        venue: 'ISEC 2027 (Research Track)',
        description: 'We run the same models through ONNX Runtime from seven programming languages, and measure what the language itself costs.',
        coverImage: 'cover.png',
        audioSummary: 'overview.mp3',
        comingSoon: true
    },
    {
        slug: 'dark-patterns-quick-commerce',
        authors: ['Tanish Taneja', 'Arihant Tripathy', 'Nimmi Rangaswamy'],
        title: 'Dark Patterns in Indian Quick Commerce Apps: A Student Perspective',
        year: 2026,
        venue: 'Bridge Over Troubled Water (CHI 2026 Workshop), Barcelona',
        description: "Our paper looks at how dark patterns show up in quick commerce apps, and the awareness-action gap where users notice the manipulation but still go along with it.",
        paperLink: 'https://arxiv.org/abs/2604.02257',
        coverImage: 'cover.jpg',
        audioSummary: 'overview.m4a',
        pageImageExtension: 'jpg',
        pageCount: 11
    },
    {
        slug: 'swenergy',
        authors: ['Arihant Tripathy', 'Ch Pavan Harshit', 'Karthik Vaidhyanathan'],
        title: 'SWEnergy: An Empirical Study on Energy Efficiency in Agentic Issue Resolution Frameworks with SLMs',
        year: 2026,
        venue: 'AGENT 2026 (ICSE Workshop)',
        description: 'We compare the energy efficiency of 4 frameworks from SWE-Bench, and find out the factors that impact energy consumption the most.',
        paperLink: 'http://arxiv.org/abs/2512.09543',
        codeLink: 'https://github.com/sa4s-serc/swenergy',
        coverImage: 'cover.png',
        audioSummary: 'overview.mp3',
        pageCount: 8
    }
];