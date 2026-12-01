import wannacry from "./studies/wannacry.js";
export const portfolio = {
  hideEmpty: false,
  documents: [
    {
      id: "professional-cv",
      title: "Professional CV",
      file: "assets/cv/Sameer_Singh_CV.pdf",
    },
    { id: "ca4-dream-cv", title: "CA-4 Dream CV", file: "" },
  ],
  cv: {
    summary:
      "BCA student at Lovely Professional University seeking a cybersecurity internship focused on vulnerability assessment. My hands-on practice includes inspecting network traffic in Wireshark and examining Linux permissions in security labs.",
    projects: ["bayora-guardshield"],
    activities: ["ctf-labs"],
    recognition: ["code-flux-2026"],
    training: ["cybersecurity-micro-credit"],
  },
  person: {
    name: "Sameer Singh",
    initials: "SS",
    headline: "Aspiring Cybersecurity Professional | VAPT Enthusiast",
    intro:
      "I study computer applications at Lovely Professional University. In CTF labs I inspect packets and Linux permissions. With my GuardShield team, I’m exploring how access controls and audit logs help defenders trace what happened.",
    aspiration: "VAPT Analyst / Penetration Tester",
    goal: "Purple Team Professional",
    strengths: ["Analytical thinking", "Curiosity", "Collaborative learning"],
    photo: "assets/photos/sameer-singh.jpeg",
  },
  academics: {
    degree: "Bachelor of Computer Applications",
    programme: "BCA Core",
    university: "Lovely Professional University",
    duration: "2026–2029",
    subjects: [],
    achievements: [],
    competencies: [
      "Packet inspection with Wireshark",
      "Linux privilege inspection",
    ],
  },
  skills: [
    {
      title: "Cybersecurity",
      items: [
        "Cybersecurity",
        "Information Security",
        "Ethical Hacking",
        "Vulnerability Assessment",
        "Security Testing",
        "Web Application Security",
      ],
    },
    {
      title: "Networking and Operating Systems",
      items: ["Computer Networking", "Linux", "Kali Linux"],
    },
    { title: "Development", items: ["TypeScript", "Full-Stack Development"] },
    {
      title: "Professional and Business Skills",
      items: ["Communication", "Market Research"],
    },
  ],
  projects: [
    {
      id: "bayora-guardshield",
      title: "Bayora GuardShield — Security Simulation Platform",
      category: "Academic team project",
      status: "Prototype in active development",
      summary:
        "Our team is developing a proof of concept for simulating offensive and defensive security workflows in a controlled environment.",
      role: "Academic project team member",
      skills: [
        "Role-based access control",
        "SHA-256 integrity checks",
        "Request filtering",
      ],
      outcome: [
        "Implemented preliminary role-based access control (RBAC) to separate privileges across user tiers.",
        "Integrated SHA-256 integrity checks into audit logging for critical system events.",
        "Evaluated defensive request filtering, including basic rate limiting and payload handling.",
      ],
    },
  ],
  studies: [wannacry],
  certifications: [
    {
      id: "cybersecurity-micro-credit",
      title: "Cybersecurity Micro-Credit Course",
      category: "Training",
      status: "Course completed · Certificate pending",
      summary:
        "Completed coursework and hands-on training with AccioJob in collaboration with IIT Guwahati. Topics included network security architecture, defensive principles and foundational vulnerability analysis.",
    },
    {
      id: "code-flux-2026",
      title: "CODE FLUX 2026 — Top 100 Participant",
      category: "Certificate of Recognition",
      issuer: "CodingBlocks LPU",
      issuerLogo: "assets/certificates/codingblocks-lpu.jpg",
      summary:
        "Recognised among the top 100 participants at the 36-hour CODE FLUX hackathon, held at Lovely Professional University from 11 to 13 September 2026.",
      cover: "assets/certificates/codingblocks-preview.jpg",
      coverAlt:
        "CODE FLUX 2026 certificate recognising Sameer Singh as a Top 100 participant",
      evidence: [
        {
          type: "pdf",
          label: "Public certificate excerpt (PDF)",
          url: "assets/certificates/code-flux-public.pdf",
        },
      ],
    },
  ],
  internships: [],
  activities: [
    {
      id: "ctf-labs",
      title: "Hands-on Security Practice & CTF Labs",
      category: "Practical training",
      summary:
        "Solved 15+ hands-on labs covering web vulnerabilities, reconnaissance and Linux privilege inspection. Used Wireshark to inspect packets and evaluated common application and network misconfigurations.",
    },
    {
      id: "code-flux-2026",
      title: "CODE FLUX 2026",
      category: "Hackathon",
      organisation: "CodingBlocks LPU",
      date: "11–13 September 2026",
      achievement: "Top 100 participant",
      status: "Top 100 participant",
      profileSkills: ["TypeScript", "Full-Stack Development"],
      role: "Participant",
      summary:
        "Participated in the 36-hour hackathon organised by CodingBlocks LPU at Lovely Professional University.",
      sources: [
        {
          label: "View certificate of recognition",
          url: "#/certifications/code-flux-2026",
        },
      ],
    },
  ],
  leadership: [],
  networking: {
    linkedin: "https://www.linkedin.com/in/sameersingh019/",
    github: "https://github.com/avenue017",
    email: "avenuesam538@gmail.com",
    connections: [],
  },
  references: [],
};
export const categories = [
  "Cyber Incident Analysis",
  "Vulnerability Analysis",
  "Digital Forensics",
  "Network Security",
  "Web Application Security",
  "Security Research",
];
