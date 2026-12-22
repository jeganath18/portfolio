export const links = {
  email: 'mailto:jeganathb2004@gmail.com',
  github: 'https://github.com/Jeganath18',
  linkedin: 'https://www.linkedin.com/in/jeganathb',
  resume: 'https://drive.google.com/file/d/1By9Wqna4FIUoWSkVicGQssxKOMwv9w_i/view?usp=sharing',
  instagram: 'https://www.instagram.com/itz_jegan_07/',
  leetcode: 'https://leetcode.com/u/Jeganath1804',
}

export const projects = [
  {
    name: 'runatlas',
    category: 'Cloud deployment platform',
    summary: 'From GitHub repository to a health-checked container on AWS ARM64 in Mumbai. GitHub Actions builds the image, GHCR stores it, and Caddy serves the running application over HTTPS.',
    skills: ['React', 'Node.js', 'Docker', 'AWS Graviton', 'GitHub Actions'],
    links: [['Live platform', 'https://runatlas.tech/'], ['Frontend', 'https://github.com/jeganath18/launchpad-console'], ['Backend', 'https://github.com/jeganath18/cedar']],
    image: '/media/runatlas.png',
  },
  {
    name: 'Nexa AI',
    category: 'Conversational commerce',
    summary: 'An AI sales assistant for Telegram and the web. It helps shoppers discover and compare products, check inventory, and ask questions in context.',
    skills: ['Node.js', 'LLM APIs', 'Telegram Bot API'],
    links: [['GitHub', 'https://github.com/jeganath18/NEXA_AI_SALES_AGENT'], ['Telegram', 'https://t.me/NexaAgenticAI_bot']],
  },
  {
    name: 'OCPP Charger Simulator',
    category: 'EV charging tools',
    summary: 'An OCPP 1.6 testing tool that simulates EV charger–server communication and exposes real-time WebSocket messages for debugging.',
    skills: ['Angular', 'TypeScript', 'WebSockets'],
    links: [['GitHub', 'https://github.com/Jeganath18/OCPP-CHARGER-SIMULATOR']],
  },
  {
    name: 'Full-Stack CRM',
    category: 'Internal business software',
    summary: 'A CRM for client records, finance tracking, and reporting. Built role-based access, responsive dashboards, and REST APIs backed by MySQL.',
    skills: ['React', 'Express', 'MySQL'],
    links: [['GitHub', 'https://github.com/Jeganath18/CRM-web']],
  },
  {
    name: 'Weather4U',
    category: 'Weather dashboard',
    summary: 'Search a city to see current temperature, humidity, and air quality, backed by an external weather API.',
    skills: ['React', 'Node.js'],
    links: [['GitHub', 'https://github.com/Jeganath18/Weather4U_WebApp']],
  },
]

export const experience = [
  {
    company: 'Truvara.ai',
    role: 'AI Research and Product Development Intern',
    date: 'Dec 2026 – Present',
    location: 'Bengaluru · Hybrid',
    impact: 'Contribute to human-in-the-loop agent workflows and build TypeScript and Rust features for a local-first desktop workspace focused on security, privacy, risk, and compliance.',
  },
  {
    company: 'Meriity',
    role: 'Software Developer · Part-time',
    date: 'Apr – Dec 2025',
    location: 'Australia · Remote',
    impact: 'Promoted from intern to part-time developer. Improved API response times by 25% through debugging and query optimization, and shipped React and Node.js features for a production conveyancing application.',
  },
  {
    company: 'Softrate Technologies',
    role: 'Full-Stack Developer Intern',
    date: 'Jun – Jul 2025',
    location: 'Chennai · On-site',
    impact: 'Built an internal CRM with role-based access and finance dashboards. Improved report-generation efficiency by 20% by optimizing backend workflows.',
  },
  {
    company: 'Plugzmart',
    role: 'Web Developer Intern',
    date: 'Dec 2024 – Jan 2025',
    location: 'IIT Madras Research Park · Chennai',
    impact: 'Built a real-time OCPP 1.6 tool for testing and debugging EV charger behavior using Angular, TypeScript, and WebSockets.',
  },
]

export const skills = [
  ['Languages', 'TypeScript, JavaScript, Rust, Java, Python, C, SQL'],
  ['Frontend', 'React, Angular, Tailwind CSS'],
  ['Backend', 'Node.js, Express, REST, WebSockets, MySQL, MongoDB, Redis'],
  ['Cloud and AI', 'AWS, Docker, GitHub Actions, Caddy, LLM APIs, AI agent workflows'],
]
