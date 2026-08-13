// Predefined chatbot responses. Structure designed to be easily replaced
// by a real AI service (OpenAI, Gemini, etc.) — just swap the `getResponse`
// function to call an API instead of reading from this local dataset.

export const chatbotResponses = [
  {
    keywords: ['about', 'yourself', 'who are you', 'introduce', 'background'],
    response:
      "I'm Umar Khan, a Full Stack Developer with 5+ years of experience. I specialize in the MERN stack, React, and AI-driven applications. I love crafting immersive digital experiences with clean code and creative design. I've delivered 48+ projects and worked with 32+ happy clients worldwide.",
  },
  {
    keywords: ['technology', 'technologies', 'tech stack', 'tools', 'languages', 'framework'],
    response:
      "I work with a modern tech stack: React.js, TypeScript, Next.js, Node.js, Express, MongoDB, PostgreSQL, Tailwind CSS, Framer Motion, and GraphQL. I also integrate AI services like OpenAI. For tools, I use Git, Docker, Vite, and Vercel for deployment.",
  },
  {
    keywords: ['project', 'projects', 'portfolio', 'work', 'showcase'],
    response:
      "I've built 48+ projects including an AI-powered analytics dashboard, a full e-commerce platform with Stripe, a real-time chat app, a project management board, and a crypto tracker. Head to the Projects page to explore them with live demos and source code!",
  },
  {
    keywords: ['service', 'services', 'offer', 'provide', 'do you do'],
    response:
      "I provide full stack web development, frontend engineering, API development, performance optimization, AI integration, and technical consulting. Whether you need a landing page, a SaaS product, or an enterprise dashboard, I can help.",
  },
  {
    keywords: ['hire', 'work with', 'available', 'freelance', 'contract'],
    response:
      "I'd love to work with you! I'm available for freelance projects and full-time opportunities. Head to the Contact page and send me a message with your project details, or email me at hello@umarkhan.dev. I respond within 24 hours!",
  },
  {
    keywords: ['experience', 'years', 'senior', 'level', 'career'],
    response:
      "I have 5+ years of professional experience. I started as a Frontend Engineer, grew into a Full Stack Developer, and now work as a Senior Full Stack Developer leading AI-powered SaaS products. I've delivered 48+ projects and worked with 32+ happy clients.",
  },
  {
    keywords: ['contact', 'reach', 'email', 'phone', 'location'],
    response:
      "You can reach me at hello@umarkhan.dev or +1 (555) 123-4567. I'm based in San Francisco, CA. The Contact page has a form you can fill out directly, and I'll respond within 24 hours!",
  },
  {
    keywords: ['resume', 'cv', 'download', 'document'],
    response:
      "You can download my resume directly from the Home page — just click the 'Download Resume' button in the hero section. It includes my full experience, skills, and certifications.",
  },
  {
    keywords: ['skill', 'skills', 'expertise', 'proficient'],
    response:
      "My skills span Frontend (React, TypeScript, Tailwind, Next.js), Backend (Node.js, Express, GraphQL), Database (MongoDB, PostgreSQL, Supabase), and Tools (Git, Docker, Vite, Figma). Check the About page for detailed skill bars!",
  },
  {
    keywords: ['price', 'cost', 'rate', 'budget', 'quote'],
    response:
      "Project pricing depends on scope and complexity. After our initial consultation, I provide a detailed quote. Reach out via the Contact page with your requirements and I'll get back to you with a tailored estimate!",
  },
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'start'],
    response:
      "Hi there! I'm Umar Khan's AI assistant. I can tell you about his skills, projects, experience, services, and how to get in touch. What would you like to know?",
  },
  {
    keywords: ['thank', 'thanks', 'great', 'awesome', 'cool'],
    response:
      "You're welcome! Feel free to ask anything else, or reach out through the Contact page to start a conversation with Umar directly.",
  },
];

export const suggestedQuestions = [
  'Tell me about yourself',
  'What technologies do you use?',
  'Show your projects',
  'What services do you provide?',
  'How can I hire you?',
  'What is your experience?',
  'How can I contact you?',
  'Where can I download your resume?',
];

export const defaultResponse =
  "Great question! I can help with info about Umar's skills, projects, experience, services, and contact details. Try asking one of the suggested questions below, or visit the Contact page to reach out directly!";

export function getChatbotResponse(message) {
  const lower = message.toLowerCase().trim();
  for (const item of chatbotResponses) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.response;
    }
  }
  return defaultResponse;
}
