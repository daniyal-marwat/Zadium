import type { Comment } from "@/types/blog";

export const comments: Record<string, Comment[]> = {
  "1": [
    // Comments for Blog 1: "The Future of Web Development: Trends to Watch in 2025"
    {
      id: "c1",
      parentId: null,
      blogId: "1",
      author: "John Developer",
      content:
        "Great article! I'm particularly excited about WebAssembly's potential. Do you think it will eventually replace JavaScript in performance-critical scenarios?",
      createdAt: new Date("2025-01-15T11:15:00Z"),
      likes: 23,
      liked: false,
    },
    {
      id: "c2",
      parentId: "c1",
      blogId: "1",
      author: "Sarah Johnson",
      content:
        "Thanks John! I don't think WebAssembly will replace JavaScript entirely, but it'll definitely complement it for specific use cases like image processing, games, and complex calculations.",
      createdAt: new Date("2025-01-15T11:45:00Z"),
      likes: 15,
      liked: true,
    },
    {
      id: "c3",
      parentId: null,
      blogId: "1",
      author: "TechEnthusiast92",
      content:
        "The section on AI-powered development tools is spot on. GitHub Copilot has already changed how I write code. Can't wait to see what's next!",
      createdAt: new Date("2025-01-15T14:20:00Z"),
      likes: 31,
      liked: true,
    },
    {
      id: "c4",
      parentId: "c3",
      blogId: "1",
      author: "CodeMaster",
      content:
        "Completely agree! Though I wonder about the learning curve for junior developers who might become too dependent on AI tools.",
      createdAt: new Date("2025-01-15T15:10:00Z"),
      likes: 8,
      liked: false,
    },
    {
      id: "c41",
      parentId: "c2",
      blogId: "1",
      author: "WASMDeveloper",
      content:
        "I've been working with WebAssembly for game development, and the performance gains are incredible! Especially for computationally intensive tasks.",
      createdAt: new Date("2025-01-15T12:30:00Z"),
      likes: 12,
      liked: false,
    },
  ],
  "2": [
    // Comments for Blog 2: "Building Scalable React Applications: Best Practices and Patterns"
    {
      id: "c5",
      parentId: null,
      blogId: "2",
      author: "ReactNinja",
      content:
        "Excellent breakdown of React patterns! The section on custom hooks was particularly helpful. I've been struggling with state management in larger apps.",
      createdAt: new Date("2025-01-12T16:30:00Z"),
      likes: 18,
      liked: true,
    },
    {
      id: "c6",
      parentId: "c5",
      blogId: "2",
      author: "Michael Chen",
      content:
        "Glad it helped! For larger apps, I'd also recommend looking into Zustand or Redux Toolkit. They can really simplify state management.",
      createdAt: new Date("2025-01-12T17:00:00Z"),
      likes: 12,
      liked: false,
    },
    {
      id: "c7",
      parentId: null,
      blogId: "2",
      author: "FrontendDev2024",
      content:
        "The testing strategies section is gold! I've been writing React components for years but never really focused on proper testing. Time to level up!",
      createdAt: new Date("2025-01-13T09:15:00Z"),
      likes: 25,
      liked: true,
    },
    {
      id: "c8",
      parentId: "c7",
      blogId: "2",
      author: "TestingGuru",
      content:
        "Testing is a game-changer! Start with React Testing Library and Jest. Once you get into the habit, you'll wonder how you ever coded without tests.",
      createdAt: new Date("2025-01-13T10:30:00Z"),
      likes: 14,
      liked: true,
    },
    {
      id: "c42",
      parentId: "c6",
      blogId: "2",
      author: "StateManagementFan",
      content:
        "Zustand is amazing! Much simpler than Redux for most use cases. The TypeScript support is excellent too.",
      createdAt: new Date("2025-01-12T18:00:00Z"),
      likes: 9,
      liked: true,
    },
  ],
  "3": [
    // Comments for Blog 3: "TypeScript Tips and Tricks: Advanced Techniques for Better Code"
    {
      id: "c9",
      parentId: null,
      blogId: "3",
      author: "TypeScriptLover",
      content:
        "Mind blown! 🤯 I've been using TypeScript for 2 years and still learned so much from this article. The utility types section is incredible.",
      createdAt: new Date("2025-01-10T10:45:00Z"),
      likes: 42,
      liked: true,
    },
    {
      id: "c10",
      parentId: "c9",
      blogId: "3",
      author: "Emily Rodriguez",
      content:
        "Thank you! TypeScript's type system is so powerful once you dive deeper. Glad I could share some of the more advanced features!",
      createdAt: new Date("2025-01-10T11:20:00Z"),
      likes: 19,
      liked: false,
    },
    {
      id: "c11",
      parentId: null,
      blogId: "3",
      author: "JSToTSConvert",
      content:
        "This is exactly what I needed! Just started migrating a large JavaScript project to TypeScript. The conditional types examples will save me hours.",
      createdAt: new Date("2025-01-10T13:30:00Z"),
      likes: 16,
      liked: true,
    },
    {
      id: "c12",
      parentId: "c11",
      blogId: "3",
      author: "MigrationExpert",
      content:
        "Pro tip: Start with strict mode disabled and gradually enable stricter settings as you migrate. Makes the transition much smoother!",
      createdAt: new Date("2025-01-10T14:15:00Z"),
      likes: 11,
      liked: false,
    },
    {
      id: "c43",
      parentId: "c10",
      blogId: "3",
      author: "ConditionalTypesMaster",
      content:
        "The conditional types section blew my mind! I never realized you could create such complex type transformations.",
      createdAt: new Date("2025-01-10T12:00:00Z"),
      likes: 14,
      liked: true,
    },
  ],
  "4": [
    // Comments for Blog 4: "The Art of API Design: Creating Developer-Friendly Interfaces"
    {
      id: "c13",
      parentId: null,
      blogId: "4",
      author: "APIArchitect",
      content:
        "Fantastic article! The section on consistent naming conventions really resonates. I've seen too many APIs with inconsistent endpoint naming.",
      createdAt: new Date("2025-01-08T17:45:00Z"),
      likes: 28,
      liked: true,
    },
    {
      id: "c14",
      parentId: "c13",
      blogId: "4",
      author: "David Kim",
      content:
        "Consistency is key! I always recommend creating an API style guide early in the project. It saves so much confusion later on.",
      createdAt: new Date("2025-01-08T18:20:00Z"),
      likes: 15,
      liked: true,
    },
    {
      id: "c15",
      parentId: null,
      blogId: "4",
      author: "RestfulDev",
      content:
        "The GraphQL vs REST comparison was really helpful. I've been on the fence about when to use each approach.",
      createdAt: new Date("2025-01-09T08:30:00Z"),
      likes: 21,
      liked: false,
    },
    {
      id: "c16",
      parentId: "c15",
      blogId: "4",
      author: "GraphQLFan",
      content:
        "GraphQL shines when you have complex data relationships and need flexible querying. REST is great for simpler, more predictable use cases.",
      createdAt: new Date("2025-01-09T09:45:00Z"),
      likes: 9,
      liked: true,
    },
  ],
  "5": [
    // Comments for Blog 5: "Mastering CSS Grid and Flexbox: A Complete Layout Guide"
    {
      id: "c17",
      parentId: null,
      blogId: "5",
      author: "CSSWizard",
      content:
        "Finally, a clear explanation of when to use Grid vs Flexbox! I've been using both randomly without really understanding their strengths.",
      createdAt: new Date("2025-01-05T12:15:00Z"),
      likes: 35,
      liked: true,
    },
    {
      id: "c18",
      parentId: "c17",
      blogId: "5",
      author: "Jessica Thompson",
      content:
        "That's exactly why I wrote this! The key is understanding that Flexbox is for 1D layouts and Grid is for 2D. Once that clicks, everything makes sense.",
      createdAt: new Date("2025-01-05T13:00:00Z"),
      likes: 22,
      liked: false,
    },
    {
      id: "c19",
      parentId: null,
      blogId: "5",
      author: "ResponsiveDesigner",
      content:
        "The dashboard layout example is perfect! I'm implementing something similar for a client project. Mind if I use this as reference?",
      createdAt: new Date("2025-01-05T15:45:00Z"),
      likes: 17,
      liked: true,
    },
    {
      id: "c20",
      parentId: "c19",
      blogId: "5",
      author: "Jessica Thompson",
      content:
        "Absolutely! That's why I shared it. Feel free to adapt it for your needs. Would love to see how it turns out!",
      createdAt: new Date("2025-01-05T16:30:00Z"),
      likes: 13,
      liked: true,
    },
    {
      id: "c44",
      parentId: "c18",
      blogId: "5",
      author: "GridLearner",
      content:
        "That 1D vs 2D explanation is perfect! It's like a lightbulb moment. Now I know exactly when to reach for each tool.",
      createdAt: new Date("2025-01-05T14:00:00Z"),
      likes: 16,
      liked: false,
    },
  ],
  "6": [
    // Comments for Blog 6: "Database Optimization Strategies for High-Performance Applications"
    {
      id: "c21",
      parentId: null,
      blogId: "6",
      author: "DatabaseDBA",
      content:
        "Solid advice on indexing strategies! The trade-offs section was particularly insightful. Too many developers add indexes without understanding the write performance impact.",
      createdAt: new Date("2025-01-03T15:20:00Z"),
      likes: 26,
      liked: true,
    },
    {
      id: "c22",
      parentId: "c21",
      blogId: "6",
      author: "Robert Martinez",
      content:
        "Exactly! Indexes are not free. Every index speeds up reads but slows down writes. Finding the right balance is crucial for performance.",
      createdAt: new Date("2025-01-03T16:00:00Z"),
      likes: 18,
      liked: false,
    },
    {
      id: "c23",
      parentId: null,
      blogId: "6",
      author: "ScalabilitySeeker",
      content:
        "The section on connection pooling saved my application! We were running into connection limit issues, and this solution worked perfectly.",
      createdAt: new Date("2025-01-04T10:30:00Z"),
      likes: 31,
      liked: true,
    },
    {
      id: "c24",
      parentId: "c23",
      blogId: "6",
      author: "PerformanceOptimizer",
      content:
        "Connection pooling is a game-changer! Also consider implementing query timeouts and monitoring slow queries to prevent resource exhaustion.",
      createdAt: new Date("2025-01-04T11:15:00Z"),
      likes: 14,
      liked: true,
    },
  ],
  "7": [
    // Comments for Blog 7: "Cybersecurity in the Age of Remote Work: Protecting Your Applications"
    {
      id: "c25",
      parentId: null,
      blogId: "7",
      author: "SecurityFirst",
      content:
        "This article couldn't be more timely! With all the remote work security breaches lately, these practices are essential for every development team.",
      createdAt: new Date("2025-01-01T09:30:00Z"),
      likes: 45,
      liked: true,
    },
    {
      id: "c26",
      parentId: "c25",
      blogId: "7",
      author: "Amanda Foster",
      content:
        "Thanks! Security has definitely become more challenging with distributed teams. The key is building security into the development process from day one.",
      createdAt: new Date("2025-01-01T10:15:00Z"),
      likes: 23,
      liked: true,
    },
    {
      id: "c27",
      parentId: null,
      blogId: "7",
      author: "RemoteWorker2024",
      content:
        "The multi-factor authentication section is spot on. We implemented this last year and it's already prevented several potential breaches.",
      createdAt: new Date("2025-01-01T14:45:00Z"),
      likes: 19,
      liked: false,
    },
    {
      id: "c28",
      parentId: "c27",
      blogId: "7",
      author: "InfoSecPro",
      content:
        "MFA is just the beginning! Also consider implementing zero-trust architecture and regular security training for your team members.",
      createdAt: new Date("2025-01-01T15:30:00Z"),
      likes: 16,
      liked: true,
    },
    {
      id: "c45",
      parentId: "c26",
      blogId: "7",
      author: "DevSecOpsAdvocate",
      content:
        "Shift-left security is crucial! We've integrated security scanning into our CI/CD pipeline and caught so many issues early.",
      createdAt: new Date("2025-01-01T11:00:00Z"),
      likes: 20,
      liked: true,
    },
  ],
  "8": [
    // Comments for Blog 8: "Machine Learning Integration in Web Applications: A Practical Approach"
    {
      id: "c29",
      parentId: null,
      blogId: "8",
      author: "MLEngineer",
      content:
        "Great practical approach to ML integration! The client-side vs server-side comparison really helped clarify when to use each approach.",
      createdAt: new Date("2024-12-28T17:00:00Z"),
      likes: 33,
      liked: true,
    },
    {
      id: "c30",
      parentId: "c29",
      blogId: "8",
      author: "Alex Rivera",
      content:
        "Glad it helped! The decision usually comes down to data privacy, latency requirements, and computational resources. Each has its place.",
      createdAt: new Date("2024-12-28T18:15:00Z"),
      likes: 20,
      liked: false,
    },
    {
      id: "c31",
      parentId: null,
      blogId: "8",
      author: "WebDevTurnedML",
      content:
        "As a web developer transitioning into ML, this article is a goldmine! The TensorFlow.js examples are exactly what I needed to get started.",
      createdAt: new Date("2024-12-29T09:30:00Z"),
      likes: 27,
      liked: true,
    },
    {
      id: "c32",
      parentId: "c31",
      blogId: "8",
      author: "TensorFlowExpert",
      content:
        "TensorFlow.js is amazing for getting started! Once you're comfortable, also check out ONNX.js for running pre-trained models efficiently in the browser.",
      createdAt: new Date("2024-12-29T11:00:00Z"),
      likes: 15,
      liked: true,
    },
  ],
  "9": [
    // Comments for Blog 9: "Microservices Architecture: When to Use and How to Implement"
    {
      id: "c33",
      parentId: null,
      blogId: "9",
      author: "ArchitecturalGuru",
      content:
        "Finally, an honest take on microservices! Too many articles promote them as a silver bullet. The trade-offs section is particularly valuable.",
      createdAt: new Date("2024-12-25T12:00:00Z"),
      likes: 38,
      liked: true,
    },
    {
      id: "c34",
      parentId: "c33",
      blogId: "9",
      author: "Chris Wilson",
      content:
        "Thanks! I've seen too many teams jump into microservices without understanding the complexity they introduce. Sometimes a well-designed monolith is the better choice.",
      createdAt: new Date("2024-12-25T13:30:00Z"),
      likes: 24,
      liked: true,
    },
    {
      id: "c35",
      parentId: null,
      blogId: "9",
      author: "DistributedSystemsDevs",
      content:
        "The service communication patterns section saved our project! We were struggling with service-to-service communication, and the async messaging approach worked perfectly.",
      createdAt: new Date("2024-12-26T08:45:00Z"),
      likes: 29,
      liked: false,
    },
    {
      id: "c36",
      parentId: "c35",
      blogId: "9",
      author: "MessageQueueMaster",
      content:
        "Async messaging is the way to go for loose coupling! Consider using event sourcing patterns as well for better auditability and system resilience.",
      createdAt: new Date("2024-12-26T10:20:00Z"),
      likes: 17,
      liked: true,
    },
  ],
  "10": [
    // Comments for Blog 10: "Progressive Web Apps: Bridging the Gap Between Web and Native"
    {
      id: "c37",
      parentId: null,
      blogId: "10",
      author: "PWAEnthusiast",
      content:
        "PWAs are the future! This guide makes implementation so much clearer. The service worker examples are perfect for getting started.",
      createdAt: new Date("2024-12-22T14:30:00Z"),
      likes: 32,
      liked: true,
    },
    {
      id: "c38",
      parentId: "c37",
      blogId: "10",
      author: "Maria Gonzalez",
      content:
        "Thank you! Service workers can be tricky at first, but once you understand the lifecycle, they become incredibly powerful for offline functionality.",
      createdAt: new Date("2024-12-22T15:15:00Z"),
      likes: 21,
      liked: false,
    },
    {
      id: "c39",
      parentId: null,
      blogId: "10",
      author: "MobileFirstDev",
      content:
        "We just launched our PWA and the engagement metrics are incredible! Installation rates are much higher than we expected.",
      createdAt: new Date("2024-12-22T18:00:00Z"),
      likes: 25,
      liked: true,
    },
    {
      id: "c40",
      parentId: "c39",
      blogId: "10",
      author: "UserExperienceExpert",
      content:
        "That's awesome! PWAs really do bridge the gap between web and native. The key is making the installation prompt feel natural and valuable to users.",
      createdAt: new Date("2024-12-22T19:30:00Z"),
      likes: 18,
      liked: true,
    },
  ],
};
