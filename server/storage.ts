import { users, projects, contactSubmissions, type User, type InsertUser, type Project, type InsertProject, type ContactSubmission, type InsertContact } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  
  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private projects: Map<number, Project>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private currentUserId: number;
  private currentProjectId: number;
  private currentContactId: number;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.contactSubmissions = new Map();
    this.currentUserId = 1;
    this.currentProjectId = 1;
    this.currentContactId = 1;
    
    // Initialize with sample projects
    this.initializeSampleProjects();
  }

  private initializeSampleProjects() {
    const sampleProjects: Omit<Project, 'id'>[] = [
      {
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce solution with React frontend, Django backend, and PostgreSQL database. Features include user authentication, payment processing, and admin dashboard.",
        technologies: ["React", "Django", "PostgreSQL"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        featured: true,
      },
      {
        title: "Task Management App",
        description: "Collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features. Built with modern web technologies.",
        technologies: ["React", "Node.js", "MongoDB"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        featured: true,
      },
      {
        title: "Weather Dashboard",
        description: "Beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics. Integrates multiple weather APIs for accurate data.",
        technologies: ["React", "API Integration", "Charts.js"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        featured: true,
      },
      {
        title: "Social Media Platform",
        description: "Full-featured social networking platform with real-time messaging, media sharing, and advanced privacy controls. Built for scalability and performance.",
        technologies: ["React", "Django", "WebSocket"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1611262588024-d12430b98920?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        featured: true,
      },
      {
        title: "Analytics Dashboard",
        description: "Comprehensive business intelligence dashboard with interactive charts, real-time data processing, and customizable reporting features for data-driven insights.",
        technologies: ["React", "D3.js", "Python"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        featured: true,
      },
    ];

    sampleProjects.forEach(project => {
      const id = this.currentProjectId++;
      this.projects.set(id, { ...project, id });
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).filter(project => project.featured);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = this.currentProjectId++;
    const project: Project = { 
      ...insertProject, 
      id,
      githubUrl: insertProject.githubUrl ?? null,
      liveUrl: insertProject.liveUrl ?? null,
      imageUrl: insertProject.imageUrl ?? null,
      featured: insertProject.featured ?? false,
    };
    this.projects.set(id, project);
    return project;
  }

  async createContactSubmission(insertContact: InsertContact): Promise<ContactSubmission> {
    const id = this.currentContactId++;
    const contact: ContactSubmission = { 
      ...insertContact, 
      id,
      subject: insertContact.subject ?? null,
      createdAt: new Date(),
    };
    this.contactSubmissions.set(id, contact);
    return contact;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
