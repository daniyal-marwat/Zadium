import type { Blog } from "@/types/blog";

export const blogs: Blog[] = [
  {
    id: "1",
    title: "The Future of Web Development: Trends to Watch in 2025",
    author: "Sarah Johnson",
    content:
      "Web development is evolving at an unprecedented pace. From the rise of AI-powered development tools to the increasing adoption of serverless architectures, developers need to stay ahead of the curve. In this comprehensive guide, we'll explore the most significant trends shaping the future of web development. WebAssembly is gaining traction as a game-changer for performance-critical applications, while progressive web apps continue to blur the lines between web and native experiences. The integration of machine learning directly into web browsers is opening new possibilities for intelligent user interfaces and real-time data processing.",
    createdAt: new Date("2025-01-15T10:30:00Z"),
    likes: 142,
    shares: 28,
    liked: true,
    shared: false,
  },
  {
    id: "2",
    title: "Building Scalable React Applications: Best Practices and Patterns",
    author: "Michael Chen",
    content:
      "Creating maintainable and scalable React applications requires careful planning and adherence to proven patterns. This article dives deep into component architecture, state management strategies, and performance optimization techniques. We'll explore how to structure your project for maximum maintainability, implement proper error boundaries, and leverage React's built-in optimization features. From custom hooks to context patterns, learn how to write cleaner, more efficient React code that stands the test of time. We'll also cover testing strategies and deployment considerations for large-scale applications.",
    createdAt: new Date("2025-01-12T14:45:00Z"),
    likes: 89,
    shares: 15,
    liked: false,
    shared: true,
  },
  {
    id: "3",
    title: "TypeScript Tips and Tricks: Advanced Techniques for Better Code",
    author: "Emily Rodriguez",
    content:
      "TypeScript has become an essential tool for modern JavaScript development, but many developers only scratch the surface of its capabilities. In this deep dive, we'll explore advanced TypeScript features that can significantly improve your code quality and developer experience. From utility types and conditional types to mapped types and template literal types, discover how to leverage TypeScript's type system to catch bugs early and create more robust applications. We'll also cover best practices for configuring TypeScript in large projects and integrating with popular frameworks.",
    createdAt: new Date("2025-01-10T09:15:00Z"),
    likes: 203,
    shares: 42,
    liked: true,
    shared: true,
  },
  {
    id: "4",
    title: "The Art of API Design: Creating Developer-Friendly Interfaces",
    author: "David Kim",
    content:
      "Well-designed APIs are the backbone of modern applications, enabling seamless integration and fostering innovation. This comprehensive guide covers the principles of creating intuitive, scalable, and maintainable APIs. We'll explore REST best practices, GraphQL considerations, and the emerging importance of API-first development. Learn how to design consistent naming conventions, implement proper error handling, and create comprehensive documentation that developers will actually want to use. We'll also discuss versioning strategies and backward compatibility considerations.",
    createdAt: new Date("2025-01-08T16:20:00Z"),
    likes: 167,
    shares: 31,
    liked: false,
    shared: false,
  },
  {
    id: "5",
    title: "Mastering CSS Grid and Flexbox: A Complete Layout Guide",
    author: "Jessica Thompson",
    content:
      "CSS Grid and Flexbox have revolutionized how we approach web layouts, but knowing when and how to use each can be challenging. This practical guide provides real-world examples and best practices for creating responsive, flexible layouts. We'll cover the fundamental differences between Grid and Flexbox, explore common layout patterns, and demonstrate how to combine both technologies effectively. From simple card layouts to complex dashboard designs, learn how to create beautiful, responsive interfaces that work across all devices and screen sizes.",
    createdAt: new Date("2025-01-05T11:30:00Z"),
    likes: 156,
    shares: 24,
    liked: true,
    shared: false,
  },
  {
    id: "6",
    title: "Database Optimization Strategies for High-Performance Applications",
    author: "Robert Martinez",
    content:
      "As applications scale, database performance becomes increasingly critical. This article explores proven strategies for optimizing database queries, designing efficient schemas, and implementing caching solutions. We'll cover indexing strategies, query optimization techniques, and the trade-offs between different database technologies. Learn how to identify performance bottlenecks, implement connection pooling, and design databases that can handle millions of requests. We'll also discuss modern approaches like database sharding and read replicas for handling extreme scale.",
    createdAt: new Date("2025-01-03T13:45:00Z"),
    likes: 98,
    shares: 19,
    liked: false,
    shared: true,
  },
  {
    id: "7",
    title:
      "Cybersecurity in the Age of Remote Work: Protecting Your Applications",
    author: "Amanda Foster",
    content:
      "The shift to remote work has fundamentally changed the cybersecurity landscape, creating new challenges for application security. This comprehensive guide covers essential security practices for modern web applications, from implementing robust authentication systems to protecting against common vulnerabilities. We'll explore secure coding practices, the importance of regular security audits, and how to create a security-first culture in your development team. Learn about the latest threats targeting remote workers and how to build applications that remain secure in distributed work environments.",
    createdAt: new Date("2025-01-01T08:00:00Z"),
    likes: 224,
    shares: 47,
    liked: true,
    shared: true,
  },
  {
    id: "8",
    title:
      "Machine Learning Integration in Web Applications: A Practical Approach",
    author: "Alex Rivera",
    content:
      "Integrating machine learning capabilities into web applications is becoming increasingly accessible, but it requires careful consideration of performance, user experience, and implementation strategies. This article provides a practical roadmap for incorporating ML features into your web apps, from simple recommendation systems to complex natural language processing. We'll explore client-side vs. server-side ML processing, discuss popular libraries and frameworks, and provide real-world examples of successful ML integrations. Learn how to balance functionality with performance while creating intelligent user experiences.",
    createdAt: new Date("2024-12-28T15:30:00Z"),
    likes: 187,
    shares: 35,
    liked: false,
    shared: false,
  },
  {
    id: "9",
    title: "Microservices Architecture: When to Use and How to Implement",
    author: "Chris Wilson",
    content:
      "Microservices architecture has gained significant popularity, but it's not a silver bullet for every application. This detailed analysis covers when microservices make sense, how to design service boundaries, and the challenges you'll face during implementation. We'll explore service communication patterns, data management strategies, and the importance of monitoring and observability in distributed systems. Learn from real-world case studies and understand the trade-offs between microservices and monolithic architectures to make informed decisions for your projects.",
    createdAt: new Date("2024-12-25T10:15:00Z"),
    likes: 134,
    shares: 22,
    liked: true,
    shared: false,
  },
  {
    id: "10",
    title: "Progressive Web Apps: Bridging the Gap Between Web and Native",
    author: "Maria Gonzalez",
    content:
      "Progressive Web Apps (PWAs) offer the best of both web and native applications, providing app-like experiences while maintaining the reach and accessibility of the web. This comprehensive guide covers PWA implementation from the ground up, including service workers, web app manifests, and offline functionality. We'll explore advanced features like background sync, push notifications, and installability. Learn how to create PWAs that provide seamless user experiences across all devices and network conditions, with practical examples and performance optimization techniques.",
    createdAt: new Date("2024-12-22T12:45:00Z"),
    likes: 178,
    shares: 33,
    liked: false,
    shared: true,
  },
];
