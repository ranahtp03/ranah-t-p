import { Home, User, Briefcase, GraduationCap, Award, Settings, Phone, Code, Cpu, LineChart } from 'lucide-react';

export const portfolioData = {
  personal: {
    name: "Ranah T P",
    role: "Electronics and Communication Engineer",
    objective: "Passionate developer with a knack for creating elegant solutions in the least amount of time. I am enthusiastic about modern web technologies, AI, and electronics.",
    email: "ranahtp04@gmail.com",
    phone: "8921706567",
    location: "Kerala, India",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  },
  skills: {
    programming: [
      { name: "Python", level: 85 },
      { name: "C++", level: 75 },
      { name: "Verilog", level: 60 },
    ],
    frameworks: [
      { name: "React.js", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Node.js", level: 80 },
    ],
    other: [
      { name: "Embedded Systems", level: 65 },
      { name: "LaTeX", level: 60 },
    ]
  },
  experience: [
    {
      id: 1,
      role: "Senior Frontend Engineer",
      company: "Tech Corp",
      duration: "2021 - Present",
      description: "Led the frontend team to build scalable web applications using React and Next.js."
    },
    {
      id: 2,
      role: "Web Developer Intern",
      company: "Startup Inc.",
      duration: "2019 - 2021",
      description: "Developed and maintained user-facing features using modern JavaScript frameworks."
    }
  ],
  education: [
    {
      id: 1,
      degree: "Btech in Electronics & Communication",
      institution: "State Engineering College",
      duration: "2023 - 2027",
      description: ""
    }
  ],
  projects: [
    {
      id: 1,
      title: "Pure-Flow – Automated Analog Oil-Water Separator",
      category: "Industrial",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80",
      description: "Designed and developed an analog-based oil-water separation system using comparator and timer ICs for real-time detection and control. Implemented sensors and relay-driven mechanisms for automated separation.",
      tech: ["Comparator ICs", "Timer ICs", "Relays", "Sensors"],
      github: "#",
      demo: "#"
    },
    {
      id: 2,
      title: "Analog Musical Keyboard",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=500&q=80",
      description: "Designed and simulated an 8-note electronic keyboard utilizing a TL074 Operational Amplifier configured as an astable multivibrator. Engineered a resistive ladder network for precise frequency control.",
      tech: ["TL074 Op-Amp", "Proteus", "Astable Multivibrator"],
      github: "#",
      demo: "#"
    },
    {
      id: 3,
      title: "Whack-a-Mole Game",
      category: "Embedded",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80",
      description: "Design and implementation of a 'Whack-a-Mole' game utilizing an 8051 microcontroller. Features LEDs, push buttons, LCD/7-segment display, and a buzzer for interactive gameplay driven by timer interrupts.",
      tech: ["8051", "Assembly/C", "Embedded"],
      github: "#",
      demo: "#"
    },
    {
      id: 4,
      title: "Digital IC Tester",
      category: "Embedded",
      image: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=500&q=80",
      description: "Automated integrated circuit (IC) tester for digital logic circuits using a microcontroller to generate test patterns and compare responses against truth tables. Configured to test various logic gates.",
      tech: ["Microcontroller", "Digital Logic", "LCD Display"],
      github: "#",
      demo: "#"
    }
  ],
  achievements: [
    {
      id: 1,
      title: "Joy of Computing using Python",
      description: "NPTEL Certification"
    },
    {
      id: 2,
      title: "Scientific Computing using Python",
      description: "Certification"
    }
  ],
  services: [
    {
      id: 1,
      title: "Web Development",
      description: "Building responsive and performant web applications.",
      icon: "Code"
    },
    {
      id: 2,
      title: "AI/ML Solutions",
      description: "Integrating intelligent models into existing workflows.",
      icon: "LineChart"
    },
    {
      id: 3,
      title: "Embedded Systems",
      description: "Designing firmware and hardware interfaces.",
      icon: "Cpu"
    }
  ],
  testimonials: [
    {
      id: 1,
      name: "Jane Smith",
      role: "CEO, Tech Solutions",
      content: "John is an exceptional developer who consistently delivers high-quality work on time."
    },
    {
      id: 2,
      name: "Mark Johnson",
      role: "Project Manager",
      content: "A great team player with deep technical knowledge and a fantastic eye for design."
    }
  ]
};
