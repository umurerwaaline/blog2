import { BlogPost, StudyItem, ProjectItem } from './types';
import alineAvatar from './assets/images/aline_avatar_1779472571445.png';
import sleekTechBanner from './assets/images/sleek_tech_banner_1779474094534.png';

export const ALINE_BIO = {
  name: "Aline Shumbusho",
  avatar: alineAvatar,
  banner: sleekTechBanner,
  title: "Aline Umurerwa Shumbusho",
  subtitle: "Professional Web Developer & UI/UX Designer 🚀",
  emoji: "✨",
  aboutText: "Hi! I’m Aline Umurerwa Shumbusho, a passionate and creative girl who loves technology, design, and learning new things every day. Welcome to my personal blog where I share my journey, experiences, and dreams. ✨ I studied Software Development and I enjoy building websites, exploring UI/UX design, and creating beautiful digital projects. Technology inspires me because it allows me to turn ideas into reality.",
  careerGoal: "I am working toward becoming a professional Web Developer and UI/UX Designer. I love creating modern, responsive, and user-friendly websites that make people happy and inspired.",
  hobbies: [
    { name: "Frontend Development", desc: "Crafting beautiful interfaces with modern frameworks", icon: "Code" },
    { name: "Blogging", desc: "Sharing my learning milestones and professional tech insights", icon: "BookOpen" },
    { name: "Graphic Design", desc: "Color theory, layout symmetry, and modern vector art", icon: "Paintbrush" },
    { name: "Learning New Technologies", desc: "Constantly expanding my knowledge horizons every single day", icon: "Sparkles" },
    { name: "Creative Projects", desc: "Transforming imagination into concrete, functional software", icon: "Cpu" }
  ]
};

export const STUDY_ITEMS: StudyItem[] = [
  {
    id: "html",
    title: "HTML",
    description: "The foundational scaffolding of the modern web.",
    details: [
      "Semantic elements for structural accessibility",
      "Embedding rich multimedia content dynamically",
      "SEO best practices, meta configuration and tags",
      "Form validation mechanisms and user input types"
    ],
    icon: "ChevronRight",
    colorClass: "from-amber-400 to-orange-500",
    difficulty: "Advanced"
  },
  {
    id: "css",
    title: "CSS",
    description: "Bringing visual personality, layout, and style to life.",
    details: [
      "Responsive design with Flexbox & CSS Grid layouts",
      "Interactive fluid animations and keyframe transitions",
      "Modern Tailwind utility pipelines for rapid styling",
      "Custom CSS custom properties and variables"
    ],
    icon: "Palette",
    colorClass: "from-blue-400 to-indigo-500",
    difficulty: "Advanced"
  },
  {
    id: "react",
    title: "React",
    description: "Architecting interactive single-page applications with declarative component hierarchies.",
    details: [
      "Dynamic hooks (useState, useEffect, useMemo, custom hooks)",
      "State management patterns and Context-driven micro-states",
      "Performance optimization, virtual DOM rendering, and reconciliation",
      "Asynchronous state updates and smooth animated transitions"
    ],
    icon: "Code",
    colorClass: "from-sky-450 to-indigo-500",
    difficulty: "Advanced"
  },
  {
    id: "javascript",
    title: "JavaScript",
    description: "Unlocking logical computations and fluid Client-interactive states.",
    details: [
      "Asynchronous fetch operations and full REST API handling",
      "DOM nodes selection, updates and custom event streaming",
      "State machines, modular patterns and reactive hooks",
      "Functional array processing, mapping and mapping pipelines"
    ],
    icon: "FileCode",
    colorClass: "from-yellow-400 to-amber-500",
    difficulty: "Intermediate"
  },
  {
    id: "php",
    title: "PHP",
    description: "Building server logic, templates, and dynamic web payloads.",
    details: [
      "Modular routing architectures, headers, and form processing",
      "Session management, secure login flows, and authorization cookies",
      "Server-side layout rendering, loops, and conditional components",
      "Object-Oriented programming in PHP (OOP) & namespaces"
    ],
    icon: "Computer",
    colorClass: "from-purple-450 to-indigo-500",
    difficulty: "Intermediate"
  },
  {
    id: "database",
    title: "Database",
    description: "Designing reliable, clean relatiometrics for digital data.",
    details: [
      "Relational normalizations, primary keys and foreign keys",
      "Advanced complex SQL joins, index optimizations, and updates",
      "Data sanitizations and parameterized SQL queries",
      "Structured transactional flows and local schema designs"
    ],
    icon: "Database",
    colorClass: "from-emerald-400 to-teal-500",
    difficulty: "Intermediate"
  },
  {
    id: "networking",
    title: "Networking",
    description: "Grasping how packets travel across nodes of the global web.",
    details: [
      "The standard TCP/IP layers and the HTTP/HTTPS request/response cycle",
      "Understanding CORS rules, DNS lookups and proxy protocols",
      "Local networking topologies, routers, switches and network subnets",
      "Websocket setups, status codes and networking ports"
    ],
    icon: "Globe",
    colorClass: "from-cyan-400 to-sky-500",
    difficulty: "Intermediate"
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description: "Framing human empathy, visual flow, and interactive satisfaction.",
    details: [
      "User journey mapping & high-fidelity interactive wireframes",
      "Harmonious palettes, contrast compliance, and typography layout scaling",
      "Component accessibility standards, and responsive tap grids",
      "Rapid prototyping, A/B research testing, and micro-interactions"
    ],
    icon: "Figma",
    colorClass: "from-violet-400 to-fuchsia-550",
    difficulty: "Advanced"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "week-one",
    title: "My First Week in Software Development & UX Design",
    category: "Learning",
    date: "May 2026",
    icon: "Sparkles",
    readTime: "3 min read",
    likes: 24,
    tags: ["Mindset", "Journey", "UIUX"],
    excerpt: "Taking my first steps in a huge world. Here's how I setup my workspace, wrote my first interactive scripts, and designed my first wireframe drafts!",
    content: `Starting a journey in tech is like entering a wonderland of creativity. On my first day, I realized Code and Design are just two different ways of telling stories!

### Overcoming the Impostor Syndrome ✨
At first, looking at complex code trees felt intimidating. But I broke down my goals into three key core rules:
1. Write 1% better styles every day.
2. Sketch ideas layout-first on physical paper before writing code.
3. Don't worry about memorizing syntax; focus on understanding the logical structure.

### Crafting My First Layout Design 📐
I sat down and made a wireframe for a green plant store. I focused heavily on visual hierarchy: providing plenty of negative space, warm organic gray borders, and soft violet accents. The reaction of my peers made me so happy and inspired! It was clear that UI/UX is truly where my heart lies.

What are your best tips for a beginner developer? Let me know in the comments below! ✨`
  },
  {
    id: "web-dev-dreams",
    title: "Why Frontend Development is Magic",
    category: "Tech",
    date: "April 2026",
    icon: "Code",
    readTime: "4 min read",
    likes: 42,
    tags: ["React", "CSS", "UIUX"],
    excerpt: "Exploring how CSS Grid, HTML Semantics, and JavaScript logic fuse to translate raw pixels on a screen into wonderful interactive experiences.",
    content: `Frontend development is unique because you immediately see the fruit of your labor! When I write a block of React code or edit a Tailwind utility, the browser refreshes instantly to reflect my imagination.

### The Power of Grid and Flexbox 🧱
Before studying Software Development, I used to think web design was about dragging and dropping elements. Now I know the structural math behind it!
* **CSS Grid** is for large two-dimensional layouts, headers, and bento dashboard grids.
* **Flexbox** handles beautiful horizontal items alignment, centered contents, and responsive cards lists.

### Typography and Spacing is 80% of UI 🖋️
You don't need a million decorations to make a website look premium. A single paired font group (like Quicksand for display titles and Inter for readable body text), coupled with generous padding (e.g. \`p-12\` instead of cramped spaces), elevates a layout immediately from a tech-demo to a polished, designer-grade portfolio piece.

Frontend isn't just about making things look good. It is about crafting seamless, heartwarming digital spaces for human beings. ✨`
  },
  {
    id: "backend-demystified",
    title: "PHP & Database: Learning the Server Side",
    category: "Projects",
    date: "March 2026",
    icon: "Database",
    readTime: "5 min read",
    likes: 18,
    tags: ["PHP", "SQL", "Database"],
    excerpt: "Connecting the user experience to persistent data arrays. Learning the database normalizations and server logic schemas.",
    content: `While frontend lets me paint the interface, learning PHP and database connectivity taught me how to store memories! A website is static without a memory.

### Developing the Trust with PHP 💻
PHP gets a lot of chatter in the development community, but I found it surprisingly logical and approachable! We created dynamic templates that render distinct content depending on request parameters, making building clean multi-item directories incredibly straightforward.

### Designing Clean Database Schemas 🗄️
Learning databases changed how I organize thoughts:
* **Relational Symmetry**: Linking items with unique keys so we never repeat information unnecessarily.
* **Normalized Data**: Grouping rows securely to avoid write conflicts.
* **Safe Queries**: Implementing parameterized commands to secure our databases.

Now I look at every app not just as dynamic cards, but as neat streams going back and forth between a browser, a router, and a database! 🪐`
  }
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: "palette-gen",
    title: "Pixel Palette Generator",
    description: "An interactive color pairing tool for designers to generate chic pastel color palettes.",
    tech: ["React State", "Tailwind CSS", "Copy API"],
    emoji: "🎨",
    colorClass: "from-indigo-100 to-teal-150 text-indigo-700 border-indigo-300",
    highlights: ["Interactive color randomizers", "Instant click-to-copy hex tags", "Aesthetic layout matches Aline's style"]
  },
  {
    id: "wireframe",
    title: "Aline's Responsive UI Sandbox",
    description: "A fun interactive toggle simulator that visualizes wireframe structures vs fully designed views.",
    tech: ["Flexbox", "Responsive CSS", "Component Hooks"],
    emoji: "📐",
    colorClass: "from-teal-100 to-emerald-200 text-teal-700 border-teal-300",
    highlights: ["Interactive skeleton toggle", "Real-time layout shifts", "Demonstrates UI/UX wireframing principles"]
  },
  {
    id: "database-schema",
    title: "Interactive Study Map Selector",
    description: "A visual grid exploring the connections between HTML structures, server-side PHP, and databases.",
    tech: ["JSON Maps", "Visual Connectors", "Study Planner"],
    emoji: "📚",
    colorClass: "from-indigo-100 to-purple-200 text-indigo-700 border-indigo-300",
    highlights: ["Visual state relations", "Quick study outline lookup", "Highly engaging visual hierarchy"]
  }
];
