localStorage.clear()
 const admin = [
  {
    id: 101,
    firstName: "Admin",
    email: "admin@gmail.com",
    password: "123"
  }
];

const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "employee1@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Design Landing Page",
        taskDescription: "Create UI for homepage",
        taskDate: "2026-03-22",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve mobile responsiveness issue",
        taskDate: "2026-03-23",
        category: "dev",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Update Colors",
        taskDescription: "Apply new theme colors",
        taskDate: "2026-03-24",
        category: "design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend",
        taskDate: "2026-03-22",
        category: "dev",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Write Docs",
        taskDescription: "Prepare API documentation",
        taskDate: "2026-03-25",
        category: "documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Fix Login Issue",
        taskDescription: "Debug authentication error",
        taskDate: "2026-03-26",
        category: "dev",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Rahul",
    email: "employee3@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Create Dashboard UI",
        taskDescription: "Design admin panel",
        taskDate: "2026-03-22",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Test Components",
        taskDescription: "Check UI components",
        taskDate: "2026-03-24",
        category: "testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Optimize Images",
        taskDescription: "Reduce image size",
        taskDate: "2026-03-25",
        category: "optimization",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Build Forms",
        taskDescription: "Create reusable form components",
        taskDate: "2026-03-23",
        category: "dev",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Bug Fixing",
        taskDescription: "Fix UI glitches",
        taskDate: "2026-03-24",
        category: "dev",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Deploy App",
        taskDescription: "Deploy to production",
        taskDate: "2026-03-27",
        category: "deployment",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Vikas",
    email: "employee5@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Research UI Trends",
        taskDescription: "Study modern UI designs",
        taskDate: "2026-03-22",
        category: "research",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Create Icons",
        taskDescription: "Design custom icons",
        taskDate: "2026-03-23",
        category: "design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Fix CSS Issues",
        taskDescription: "Resolve layout bugs",
        taskDate: "2026-03-24",
        category: "dev",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];
export  const setLocalStorage=()=>{
localStorage.setItem("employees",JSON.stringify(employees))
localStorage.setItem("admin",JSON.stringify(admin))
}
export const getLocalStorage=()=>{
const employees =JSON.parse(localStorage.getItem("employees"))
const admin=JSON.parse(localStorage.getItem("admin"))
return {employees,admin}

}