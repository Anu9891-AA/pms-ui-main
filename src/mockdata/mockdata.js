/**
 * Mock Data for Goal, Plan, and Action pages
 */

export const mockGoals = [
    {
        goalId: 1,
        goalName: "JavaScript Mastery",
        shortDescription: "Learn advanced JavaScript concepts",
        longDescription: "Master ES6+, async programming, and modern JavaScript frameworks to build scalable applications.",
        minimumDuration: 30,
        maximumDuration: 60,
        goalStatus: "Active",
        createdDate: "2026-01-15",
        updatedDate: "2026-04-01",
    },
    {
        goalId: 2,
        goalName: "React Development",
        shortDescription: "Complete React.js course",
        longDescription: "Learn React from basics to advanced patterns, including hooks, context API, and state management with Redux.",
        minimumDuration: 45,
        maximumDuration: 90,
        goalStatus: "Active",
        createdDate: "2026-02-20",
        updatedDate: "2026-04-10",
    },
];

export const mockPlans = [
    {
        planId: 1,
        name: "JavaScript Fundamentals",
        level: "Beginner",
        shortDescription: "Core JavaScript concepts",
        longDescription: "Learn variables, data types, functions, objects, and arrays in JavaScript.",
        goalId: 1,
    },
    {
        planId: 2,
        name: "React Hooks & State Management",
        level: "Advanced",
        shortDescription: "Advanced React patterns",
        longDescription: "Master React hooks, custom hooks, context API, and Redux for state management.",
        goalId: 2,
    },
];

export const mockActions = [
    {
        actionId: 1,
        name: "Learn Variables and Scope",
        seqNo: 1,
        type: "Learning",
        planId: 1,
        createdDate: "2026-01-15",
        minimumDuration: 5,
        maximumDuration: 10,
        shortDescription: "Understand variable declarations",
        longDescription: "Learn about var, let, const and variable hoisting in JavaScript.",
        status: "Completed",
    },
    {
        actionId: 2,
        name: "Implement React Component",
        seqNo: 1,
        type: "Hands-on",
        planId: 2,
        createdDate: "2026-02-20",
        minimumDuration: 15,
        maximumDuration: 30,
        shortDescription: "Build a functional component",
        longDescription: "Create a reusable React functional component with hooks and state management.",
        status: "In Progress",
    },
];
