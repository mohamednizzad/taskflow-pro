export const initialTasks = [
  {
    id: 1,
    title: "Design System Implementation",
    description: "Create comprehensive design system for the application",
    priority: "High",
    status: "In Progress",
    assignee: "John Doe",
    dueDate: new Date(2024, 2, 15),
    category: "Development",
    progress: 75,
    tags: ["Design", "Frontend"]
  },
  {
    id: 2,
    title: "API Integration",
    description: "Integrate REST APIs for data management",
    priority: "High",
    status: "Todo",
    assignee: "Jane Smith",
    dueDate: new Date(2024, 2, 20),
    category: "Backend",
    progress: 25,
    tags: ["API", "Backend"]
  },
  {
    id: 3,
    title: "User Authentication",
    description: "Implement secure user authentication system",
    priority: "Critical",
    status: "In Progress",
    assignee: "Mike Johnson",
    dueDate: new Date(2024, 2, 10),
    category: "Security",
    progress: 90,
    tags: ["Security", "Auth"]
  },
  {
    id: 4,
    title: "Performance Optimization",
    description: "Optimize application performance and loading times",
    priority: "Medium",
    status: "Todo",
    assignee: "Sarah Wilson",
    dueDate: new Date(2024, 2, 25),
    category: "Performance",
    progress: 10,
    tags: ["Performance", "Optimization"]
  },
  {
    id: 5,
    title: "Testing Suite",
    description: "Develop comprehensive testing suite",
    priority: "Medium",
    status: "Completed",
    assignee: "David Brown",
    dueDate: new Date(2024, 1, 28),
    category: "Testing",
    progress: 100,
    tags: ["Testing", "QA"]
  }
];

export const priorities = [
  { text: "Low", value: "Low" },
  { text: "Medium", value: "Medium" },
  { text: "High", value: "High" },
  { text: "Critical", value: "Critical" }
];

export const statuses = [
  { text: "Todo", value: "Todo" },
  { text: "In Progress", value: "In Progress" },
  { text: "Review", value: "Review" },
  { text: "Completed", value: "Completed" }
];

export const categories = [
  { text: "Development", value: "Development" },
  { text: "Backend", value: "Backend" },
  { text: "Security", value: "Security" },
  { text: "Performance", value: "Performance" },
  { text: "Testing", value: "Testing" },
  { text: "Design", value: "Design" }
];

export const teamMembers = [
  { text: "John Doe", value: "John Doe" },
  { text: "Jane Smith", value: "Jane Smith" },
  { text: "Mike Johnson", value: "Mike Johnson" },
  { text: "Sarah Wilson", value: "Sarah Wilson" },
  { text: "David Brown", value: "David Brown" }
];