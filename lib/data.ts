export const profile = {
  name: "Vignesh",
  title: "Java Developer | Spring Boot Developer | Backend Engineer",
  roles: ["Java Developer", "Spring Boot Developer", "Backend Engineer"],
  subheadline:
    "Building secure, scalable, and high-performance backend applications using Java, Spring Boot, Spring Security, JWT Authentication, Hibernate, and MySQL.",
  description:
    "Motivated Java Developer with hands-on experience in backend development, REST API design, authentication systems, and database-driven applications. Passionate about building reliable software solutions and continuously learning modern technologies.",
  location: "Cheyyar, Tiruvannamalai District, Tamil Nadu, India",
  email: "vigneshfelicks@gmail.com",
  phone: "6385336106",
  linkedin: "https://linkedin.com/in/vignesh-s-911561354",
  github: "https://github.com/vigneshfelicks",
  availability: "Open to Work | Willing to Relocate",
  photo: "/vignesh.png",
}

export const about = {
  content: [
    "I am a BCA graduate passionate about Java Backend Development and Software Engineering. I have built multiple real-world projects using Spring Boot, Spring Security, JWT Authentication, Hibernate, JPA, and MySQL.",
    "I enjoy solving problems, developing secure applications, designing REST APIs, and learning modern backend technologies.",
  ],
}

export const skillGroups: { category: string; skills: string[] }[] = [
  { category: "Programming Languages", skills: ["Java"] },
  {
    category: "Backend Development",
    skills: ["Spring Boot", "Spring Security", "REST APIs", "JWT Authentication", "Hibernate", "JPA"],
  },
  { category: "Database", skills: ["MySQL"] },
  { category: "Version Control", skills: ["Git", "GitHub"] },
  { category: "Build Tools", skills: ["Maven"] },
  { category: "Frontend", skills: ["HTML", "CSS", "JavaScript"] },
  {
    category: "Core Java",
    skills: [
      "Object-Oriented Programming",
      "Collections Framework",
      "Exception Handling",
      "Java 8 Features",
      "Lambda Expressions",
      "Streams API",
      "Optional",
    ],
  },
  { category: "Tools", skills: ["Spring Tool Suite (STS)", "Eclipse", "MySQL Workbench"] },
]

export type Project = {
  title: string
  github: string
  technologies: string[]
  description: string
  features: string[]
}

export const projects: Project[] = [
  {
    title: "User Authentication System",
    github: "https://github.com/vigneshfelicks/user-authentication",
    technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "Hibernate", "JPA", "MySQL", "Maven"],
    description:
      "Developed a secure authentication and authorization system implementing JWT-based authentication and role-based access control.",
    features: [
      "User Registration",
      "Login Authentication",
      "JWT Token Generation",
      "Token Validation",
      "Spring Security Integration",
      "Role-Based Authorization",
      "REST API Development",
      "Database Integration",
    ],
  },
  {
    title: "E-Commerce Cart Management System",
    github: "https://github.com/vigneshfelicks/spring-boot-cart",
    technologies: ["Java", "Spring Boot", "Spring Security", "Hibernate", "JPA", "MySQL", "Maven"],
    description:
      "Developed a backend e-commerce application supporting product management, cart functionality, and secure API access.",
    features: [
      "Product Management",
      "Cart Operations",
      "CRUD Functionality",
      "REST APIs",
      "Database Integration",
      "Spring Security",
      "Layered Architecture",
    ],
  },
  {
    title: "Vehicle Rental Management System",
    github: "https://github.com/vigneshfelicks/Vehical-RentalManagement-Sysytem-java-oops-",
    technologies: ["Java", "OOP", "Properties API"],
    description:
      "Built a vehicle rental application implementing Object-Oriented Programming concepts and business logic.",
    features: [
      "Vehicle Booking",
      "Customer Management",
      "Rental Tracking",
      "Billing System",
      "Encapsulation",
      "Inheritance",
      "Polymorphism",
    ],
  },
]

export const experience = {
  title: "Java Full Stack Development Training & Internship",
  organization: "Besant Technologies, Velachery, Chennai",
  duration: "1 Year",
  description:
    "Completed intensive training and internship-focused learning in Java Full Stack Development with hands-on experience in backend application development, REST APIs, authentication systems, database integration, and software engineering best practices.",
  technologies: [
    "Core Java",
    "Spring Boot",
    "Spring Security",
    "Hibernate",
    "JPA",
    "MySQL",
    "Git",
    "GitHub",
    "REST APIs",
  ],
}

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Arignar Anna Government Arts College, Cheyyar",
  university: "Thiruvalluvar University",
  year: "2024",
  cgpa: "7.617",
}

export const certifications = [
  {
    title: "Java Full Stack Development Training & Internship",
    issuer: "Besant Technologies, Velachery, Chennai",
  },
]
