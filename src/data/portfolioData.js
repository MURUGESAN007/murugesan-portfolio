export const NAV_LINKS = ['About', 'Skills', 'Projects', 'Achievements', 'Education', 'Resume', 'Contact'];

export const PERSONAL = {
  name: 'Murugesan S',
  title: 'Java Full Stack Developer',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 8072525125',
  email: 'murugesan04012003@gmail.com',
  github: 'https://github.com/MURUGESAN007',
  linkedin: 'https://linkedin.com/in/murugesan-s-java-dev/',
  leetcode: 'https://leetcode.com/u/murugesan_dev/',
  objective:
    'Java Full Stack Developer with strong expertise in Java, Spring Boot, Hibernate, REST APIs, and Microservices architecture. Experience in migrating monolithic applications to distributed microservices with API Gateways, Service Discovery, and Database per Service patterns. Passionate about designing robust backend systems, secure RESTful APIs, and solving algorithmic problems with clean, optimized code.',
};

export const STATS = [
  { value: '3+',   label: 'Projects Built',  sub: 'Java & Spring Boot platforms', color: '#10B981' },
  { value: '100+', label: 'DSA Solved',      sub: 'LeetCode & Problem Solving',  color: '#F59E0B' },
  { value: '73%',  label: 'TCS NQT Score',   sub: 'National Qualifier 2022',      color: '#8B5CF6' },
  { value: '7.71', label: 'B.Sc CGPA',       sub: 'Computer Science Graduate',    color: '#3B82F6' },
];

export const STRENGTHS = [
  { icon: '⚡', text: 'Backend Design: REST APIs, Spring Boot & microservices decoupling' },
  { icon: '🔧', text: 'Database Management: Schema design, optimization, and complex queries (MySQL)' },
  { icon: '🚀', text: 'Adaptability & Continuous Learning: Eager to adapt to new technologies and architectures' },
];

export const SKILLS = [
  {
    cat: 'Programming & Core Concepts',
    icon: '☕',
    color: '#F59E0B',
    tags: ['Java', 'OOP', 'Collections', 'Exception Handling', 'Multithreading', 'File Handling', 'Data Structures & Algorithms'],
  },
  {
    cat: 'Backend & Frameworks',
    icon: '⚙️',
    color: '#3B82F6',
    tags: ['Spring Boot', 'Spring Framework', 'Spring Cloud', 'Hibernate', 'JPA', 'JDBC', 'Servlets', 'JSP', 'REST APIs', 'Microservices'],
  },
  {
    cat: 'Frontend Technologies',
    icon: '🖥️',
    color: '#8B5CF6',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    cat: 'Databases & ORM',
    icon: '🗄️',
    color: '#10B981',
    tags: ['MySQL', 'Oracle SQL', 'Centralized/Distributed Schema', 'Hibernate ORM', 'JPA Entity Mapping', 'JPQL'],
  },
  {
    cat: 'Tools & Ecosystem',
    icon: '🛠️',
    color: '#EF4444',
    tags: ['Git', 'GitHub', 'Maven', 'Postman', 'Eureka Server', 'OpenFeign', 'API Gateway', 'Eclipse', 'VS Code'],
  },
  {
    cat: 'Soft Skills & Training',
    icon: '🧠',
    color: '#06B6D4',
    tags: ['Problem Solving', 'Structured Development', 'Technical Recruiter Focused', 'Team Collaboration'],
  },
];

export const PROJECTS = [
  {
    id: 'microservices-quiz',
    num: '01',
    title: 'Microservices-Based Quiz Application',
    subtitle: 'Distributed Microservices Architecture',
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Eureka', 'OpenFeign', 'Hibernate', 'JPA', 'MySQL', 'Maven'],
    accent: '#10B981',
    gradient: 'from-emerald-500/10 to-teal-500/5',
    isHero: true,
    description:
      'A fully decoupled, production-ready distributed microservices system migrated from a monolithic architecture. Features service discovery, central routing via an API gateway, load balanced inter-service communication, and dedicated databases per service.',
    github: 'https://github.com/MURUGESAN007/springboot-quiz-microservices.git',
    points: [
      'Migrated monolithic QuizApp into dynamic, distributed microservices using Spring Boot & Spring Cloud.',
      'Designed and deployed independent backend services: Question Service, Quiz Service, Eureka Service Registry, and API Gateway.',
      'Implemented Database Per Service pattern with separate MySQL schemas to ensure data autonomy and database scaling.',
      'Configured Eureka Server for service discovery and dynamic routing to handle load-balancing.',
      'Used OpenFeign for declarative, type-safe REST communication and inter-service API calls.',
      'Centralized client requests through an API Gateway with path rewriting and unified routing policies.',
      'Created custom logic for random question generation, answer evaluation, and real-time score calculations.',
    ],
    screenshots: [
      { file: '01-architecture.png', title: 'Decoupled Microservice Architecture' },
      { file: '02-eureka-dashboard.png', title: 'Eureka Service Discovery Registry' },
      { file: '03-add-question.png', title: 'Question Service API — Add Question' },
      { file: '04-get-question.png', title: 'Question Service API — Fetch by ID' },
      { file: '05-getall-question.png', title: 'Question Service API — List All Questions' },
      { file: '06-create-quiz.png', title: 'Quiz Service API — Create Quiz' },
      { file: '07-fetch-quiz.png', title: 'Quiz Service API — Fetch Quiz Questions' },
      { file: '08-submit-quiz.png', title: 'Quiz Service API — Validate & Score Quiz' },
      { file: '09-database-overview.png', title: 'Centralized Database Administration Overview' },
      { file: '10-question-table.png', title: 'MySQL Question Entity Table Structure' },
    ],
  },
  {
    id: 'quiz-app-monolith',
    num: '02',
    title: 'Quiz Application (Spring Boot)',
    subtitle: 'Monolithic Spring Boot Backend',
    tech: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'MySQL', 'Maven', 'REST APIs'],
    accent: '#3B82F6',
    gradient: 'from-blue-500/10 to-indigo-500/5',
    isHero: false,
    description:
      'The foundation project: a monolithic Spring Boot backend serving quiz administration. Exposes RESTful APIs for question pools, custom quiz creations, answer checks, and database transaction management via JPA.',
    github: 'https://github.com/MURUGESAN007/quiz-app-spring-boot.git',
    points: [
      'Built a centralized quiz management server using Java & Spring Boot Web MVC.',
      'Designed database schemas and mapped relational entities using Hibernate ORM and JPA.',
      'Created comprehensive REST APIs for full CRUD operations on question banks and quizzes.',
      'Developed core logical algorithms to evaluate submitted answers and calculate scores instantaneously.',
      'Tested REST endpoints using Postman to verify transactional consistency and JSON payloads.',
    ],
  },
  {
    id: 'employee-management',
    num: '03',
    title: 'Employee Management System',
    subtitle: 'Clean MVC REST System',
    tech: ['Java', 'Spring Boot', 'Hibernate', 'Spring Data JPA', 'MySQL', 'REST APIs', 'Postman'],
    accent: '#8B5CF6',
    gradient: 'from-violet-500/10 to-fuchsia-500/5',
    isHero: false,
    description:
      'A production-style employee registry service implementing clean MVC architecture. Offers robust input validation, centralized error handling, resource mappings, and responsive repository database queries.',
    github: 'https://github.com/MURUGESAN007/employee-management-system',
    points: [
      'Developed a scalable employee registry backend service using Spring Boot and Spring Data JPA.',
      'Designed and enforced standard Controller-Service-Repository architecture separating business rules.',
      'Integrated Hibernate JPA for mapping entity relations and optimizing MySQL database operations.',
      'Configured global exception handling utilizing @ControllerAdvice to return standardized JSON error bodies.',
      'Applied Spring Validation annotations (@NotNull, @Size, @Email) to validate incoming API payloads.',
    ],
  },
];

export const EDUCATION = [
  {
    year: '2020 – 2023',
    degree: 'B.Sc Computer Science',
    inst: 'Thiruvalluvar University, Vellore',
    score: 'CGPA: 7.71 / 10',
    details: 'Focused on algorithms, object-oriented programming, data structures, and database management systems.',
    accent: '#10B981',
  },
  {
    year: '2020',
    degree: 'Higher Secondary Education (Computer Science)',
    inst: 'State Board School, Tamil Nadu',
    score: 'Percentage: 67.17%',
    details: 'Core subjects included Mathematics, Computer Science, Physics, and Chemistry.',
    accent: '#8B5CF6',
  },
  {
    year: '2018',
    degree: 'Secondary School Education (SSLC)',
    inst: 'State Board School, Tamil Nadu',
    score: 'Percentage: 77.06%',
    accent: '#8B5CF6',
  }
];

export const ACHIEVEMENTS = [
  {
    icon: '🧠',
    title: '100+ LeetCode DSA Solved',
    text: 'Strong understanding of data structures and algorithms, focusing on arrays, binary search, sliding window, and two-pointer techniques to optimize logic execution.'
  },
  {
    icon: '🏆',
    title: '73% TCS NQT Score',
    text: 'Scored 73% in the Tata Consultancy Services National Qualifier Test (TCS NQT) in July 2022, proving quantitative, reasoning, and programming competency.'
  },
  {
    icon: '📘',
    title: 'Java Full Stack Development Training',
    text: 'Completed comprehensive Java Full Stack training at QSpiders Training Institute, mastering Core Java, Spring Boot, JDBC, Servlets, JSP, Hibernate, and SQL.'
  }
];
