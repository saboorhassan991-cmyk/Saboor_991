export interface Experience {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  description: string[];
  technologies: string[];
  icon?: string;
}

export interface Skill {
  category: string;
  icon?: string;
  skills: {
    name: string;
    level: number;
  }[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  socials: {
    name: string;
    url: string;
    icon?: string;
  }[];
}

export const personalInfo = {
  name: "SABOOR UL HASSAN",
  title: "FULL STACK DEVELOPER",
  subtitle: "SOFTWARE ENGINEER",
  bio: "Dynamic and Versatile Full Stack Developer with a solid background in multi-platform mobile application development, passionate about building robust and user-centric digital solutions. At AL RAWNAQ ICP, I oversee the complete digital ecosystem, providing end-to-end management for the company's core ERP system, corporate website, and its multi-platform mobile applications on both iOS and Android. My work focuses on not just maintaining these platforms but also on strategically optimizing them to enhance operational efficiency, elevate user engagement, and drive business growth.",
  experience: "3+ YRS",
  status: "EMPLOYED",
  location: "Doha, Qatar",
  email: "saboorhassan991@gmail.com",
  phone: "+974-5207-8702",
};

export const experiences: Experience[] = [
  {
    company: "AL RAWNAQ ICP",
    role: "FULL STACK DEVELOPER",
    period: "Present - Doha, Qatar",
    responsibilities: [
      "Engineered and maintained the full-stack ERP system, optimizing performance and ensuring system stability for continuous business operations.",
      "Oversaw the complete application lifecycle for the company's website and mobile apps, from feature development to deployment and ongoing management.",
      "Drove website and mobile app performance optimization, enhancing usability and increasing user engagement.",
      "Managed all aspects of bug resolution and technical support, proactively identifying and resolving issues to ensure a seamless user experience.",
      "Executed and monitored cross-platform SEO strategies that significantly improved search rankings and boosted organic traffic.",
      "Collaborated cross-functionally with design and development teams to enforce strong UI/UX principles, resulting in intuitive and user-centric digital products.",
      "Implemented proactive monitoring tools to anticipate and mitigate potential system anomalies before they impacted users.",
      "Streamlined internal processes through ERP system customization, improving operational efficiency and data management.",
      "Mentored junior team members and provided training on new application features, fostering a culture of continuous improvement.",
      "Championed the adoption of new technologies and development methodologies to keep the company's digital platforms competitive and scalable.",
      "Directed system migrations and upgrades for the ERP and company website, minimizing downtime and ensuring data integrity.",
      "Architected new backend services and APIs to support both web and mobile applications, enhancing platform scalability and data synchronization.",
      "Developed and implemented a robust quality assurance (QA) process, reducing bug-related issues by over a significant percentage.",
      "Analyzed user feedback and analytics to inform the product roadmap and prioritize features that drove the most business value.",
      "Led cross-functional meetings with stakeholders to gather requirements, provide technical insights, and manage project timelines.",
      "Established and maintained development and production environments, including version control and continuous integration/continuous deployment (CI/CD) pipelines.",
    ],
  },
  {
    company: "IBTIDAH SOLUTIONS LTD",
    role: "IOS APP DEVELOPER",
    period: "LHR, Pakistan",
    responsibilities: [
      "Led end-to-end iOS app development, from UI/UX design to deployment and post-launch support, ensuring high-quality delivery aligned with user needs.",
      "Developed project roadmaps and resource plans for mobile apps, balancing design, development, and risks to meet expectations.",
      "Managed and mentored a cross-functional team of iOS developers, designers, and QA engineers, fostering innovation and continuous improvement.",
      "Oversaw comprehensive project documentation for iOS apps, ensuring transparency and alignment on design and development progress.",
      "Served as primary liaison between stakeholders and technical teams, defining project scope and communicating objectives for mobile apps.",
      "Implemented Agile/Scrum methodologies in mobile app development, optimizing team productivity and adaptability to design and technical changes.",
      "Monitored budget and resource utilization for iOS app projects, ensuring cost-effective execution without compromising quality or design.",
      "Utilized project management tools (Jira, Trello, Asana) to track design and development progress and facilitate team collaboration.",
      "Conducted risk assessments and mitigation for mobile app projects, proactively addressing potential issues to maintain schedules.",
      "Led UAT and QA processes for iOS applications, ensuring the final product met client and end-user expectations for functionality and UX.",
      "Provided post-launch support for iOS apps, analyzing feedback and coordinating updates to enhance functionality and user engagement.",
      "Fostered a collaborative work environment within the iOS development and design team, encouraging knowledge sharing and professional growth.",
      "Debugged and optimized app performance, addressing memory leaks, CPU usage, and battery consumption for a smooth user experience.",
      "Maintained design systems and style guides, ensuring visual consistency and brand alignment across all iOS app interfaces.",
      "Stayed current with the latest iOS technologies and design trends, continuously seeking opportunities for innovation and improvement in app development.",
      "Led technical discussions and code reviews, ensuring adherence to coding standards, architectural best practices, and maintainability of the iOS codebase.",
    ],
  },
  {
    company: "SOFIT CONSULTANCY TECH NET GROUP",
    role: "IOS APP DEVELOPER",
    period: "ISB, Pakistan",
    responsibilities: [
      "Directed the full lifecycle of iOS app development, from UI/UX design to deployment, ensuring high-quality, user-centric delivery.",
      "Architected comprehensive project roadmaps and resource plans for mobile applications, balancing design, development, and risk to ensure on-time delivery.",
      "Managed and mentored a cross-functional team of developers, designers, and QA engineers, elevating team performance and fostering a culture of innovation.",
      "Liaised directly with stakeholders, translating business objectives into clear technical requirements and defining project scope.",
      "Implemented Agile/Scrum methodologies to optimize team productivity and enhance adaptability to evolving project requirements.",
      "Managed project budgets and resource allocation, ensuring cost-effective execution without compromising quality or design standards.",
      "Conducted proactive risk assessments and implemented mitigation strategies to maintain project schedules.",
      "Directed all UAT and Quality Assurance processes, ensuring final products met and exceeded client expectations for functionality and user experience.",
      "Spearheaded post-launch support, analyzing user feedback and coordinating updates to continuously enhance app functionality and user engagement.",
      "Optimized core app performance by addressing memory leaks, CPU usage, and battery consumption for a seamless user experience.",
      "Maintained and enforced design systems, ensuring visual consistency and brand alignment across all user interfaces.",
      "Championed technical discussions and conducted rigorous code reviews to ensure adherence to coding standards, architectural best practices, and code maintainability.",
      "Pioneered the adoption of new iOS frameworks to modernize the codebase and accelerate the development cycle.",
      "Integrated and managed third-party APIs and SDKs, expanding app functionality to include new features like social media integration and analytics.",
      "Reduced app launch time and memory usage by implementing advanced performance profiling tools, leading to a smoother user experience.",
      "Authored comprehensive technical documentation and API specifications, ensuring seamless team collaboration and efficient onboarding for new developers.",
      "Collaborated directly with the marketing and business development teams to implement analytics and A/B testing, informing product decisions and driving user engagement.",
      "Cultivated a positive and collaborative work environment by mentoring junior developers and facilitating knowledge-sharing sessions.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Full-Stack ERP System",
    description: [
      "Engineered and maintained complete ERP system for business operations",
      "Optimized performance and ensured system stability for continuous operations",
      "Streamlined internal processes through system customization",
      "Architected backend services and APIs for web and mobile applications",
    ],
    technologies: ["Full-Stack", "ERP Systems", "API Design", "Database Systems", "CI/CD"],
  },
  {
    title: "Multi-Platform Mobile Applications",
    description: [
      "Developed and maintained iOS and Android applications",
      "Oversaw complete application lifecycle from development to deployment",
      "Drove performance optimization enhancing usability and user engagement",
      "Implemented cross-platform solutions with synchronized data",
    ],
    technologies: ["iOS", "Android", "Swift", "Kotlin", "REST APIs", "Firebase"],
  },
  {
    title: "Corporate Website & Digital Platform",
    description: [
      "Managed corporate website with strategic SEO optimization",
      "Improved search rankings and boosted organic traffic significantly",
      "Implemented proactive monitoring tools for system health",
      "Directed system migrations and upgrades minimizing downtime",
    ],
    technologies: ["WordPress", "SEO/SEM", "Web Development", "UI/UX Design", "Analytics"],
  },
];

export const skills: Skill[] = [
  {
    category: "Full-Stack Development",
    skills: [
      { name: "Frontend Development", level: 92 },
      { name: "Backend Development", level: 90 },
      { name: "API Design & Integration", level: 88 },
      { name: "Database Systems", level: 85 },
      { name: "System Architecture", level: 87 },
    ],
  },
  {
    category: "Mobile Development",
    skills: [
      { name: "iOS (Swift/SwiftUI)", level: 95 },
      { name: "Android Development", level: 85 },
      { name: "Cross-Platform", level: 88 },
      { name: "Mobile UI/UX", level: 90 },
    ],
  },
  {
    category: "ERP & Enterprise Systems",
    skills: [
      { name: "ERP Systems", level: 90 },
      { name: "System Integration", level: 88 },
      { name: "Data Management", level: 87 },
      { name: "Process Optimization", level: 85 },
    ],
  },
  {
    category: "Web Technologies",
    skills: [
      { name: "WordPress", level: 88 },
      { name: "Laravel PHP", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    category: "DevOps & Tools",
    skills: [
      { name: "CI/CD Pipelines", level: 85 },
      { name: "Git", level: 90 },
      { name: "Azure", level: 80 },
      { name: "Docker", level: 75 },
    ],
  },
  {
    category: "Project Management",
    skills: [
      { name: "Agile/Scrum", level: 92 },
      { name: "Jira", level: 90 },
      { name: "Trello", level: 88 },
      { name: "Asana", level: 85 },
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", level: 85 },
      { name: "C++", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "Swift", level: 95 },
    ],
  },
  {
    category: "AI & Data Science",
    skills: [
      { name: "Neural Networks", level: 80 },
      { name: "Machine Learning", level: 75 },
      { name: "NLP", level: 75 },
      { name: "Data Analytics", level: 80 },
    ],
  },
];

export const education = {
  degree: "Bachelor in Software Engineering",
  university: "University of Lahore",
  previous: "Pre-Engineering - KIPS College",
};

export const trainingCourses = [
  "Mobile App Development",
  "Game Development Unity",
  "Computer Networking",
  "Natural Language Processing NLP Projects",
  "IOT (Internet of Things) Projects",
  "Trading Workshops",
  "Amazon, Shopify, E-Commerce",
  "WordPress Web Development",
  "AI Robotics",
  "Data Science",
  "Digital Marketing",
  "SEO (Search Engine Optimization)",
  "Graphic Designing",
  "Cloud Computing",
];

export const participations = [
  "Modern Web Development Conference",
  "DevOps and CI/CD Workshop",
  "Data Science for Business Analytics",
  "Agile Project Management Symposium",
  "Full-Stack Security Summit",
  "API Development & Integration Seminar",
  "Mobile UI/UX Design Masterclass",
  "Database Systems & Big Data Forum",
  "Serverless Architecture Workshop",
  "Software Testing & Quality Assurance Conference",
  "User Experience (UX) Research Seminar",
];

export const contactInfo: ContactInfo = {
  email: "saboorhassan991@gmail.com",
  phone: "+974-5207-8702",
  location: "Doha, Qatar",
  socials: [
    { name: "Email", url: "mailto:saboorhassan991@gmail.com" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/saboor-ul-hassan-447541326" },
    { name: "GitHub", url: "https://github.com" },
  ],
};

export const expertise = [
  "Full-Stack Development",
  "Cross-Platform Mobile Application Development",
  "Enterprise Resource Planning (ERP) Systems",
  "Digital Platform Optimization",
  "Technical Project Leadership",
  "Application Lifecycle Management (ALM)",
  "Strategic SEO & SEM",
  "Web & Mobile UI/UX Design",
  "Advanced Bug Diagnostics",
  "IT Infrastructure & Systems Administration",
  "Continuous Integration/Continuous Deployment (CI/CD)",
  "API Design & Integration",
  "Data Security & Privacy Protocols",
  "Cross-Functional Collaboration",
  "Software Quality Assurance (QA)",
  "WordPress Web Development",
  "Python, NLP, Neural Networks",
  "OOP, C++, Data-structure Programming",
  "Database Systems",
  "Operating System",
  "Software Design Architecture",
  "Microsoft Office 365, Azure, ERP",
  "Agile/ SDLC",
  "Business Development, Customer Support",
];
