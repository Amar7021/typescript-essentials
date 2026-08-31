// Utility Types

type Status = "pending" | "in-progress" | "completed"

interface Todo {
    title: string;
    task: string;
    status: Status;
    createdAt: Date;    
}

const todo:Todo = {
    title: "unique",
    task: "something random",
    status: "pending",
    createdAt: new Date()
}

// Partial 
type PartialTodo =  Partial<Todo>

const partialTodo: PartialTodo = {
    status: "completed"
}

// Required
type RequiredTodo = Required<Todo>

const requiredTodo: RequiredTodo = {
    task: "something",
    title: "random",
    status: "in-progress",
    createdAt: new Date()
}

// Pick 
type PickTodo = Pick<Todo, "title"| "task">

const pickTodo: PickTodo = {
    title: "need to read",
    task: "random string"
}

// Omit
type OmitTodo = Omit<Todo, "createdAt">

const omitTodo: OmitTodo = {
    task: "don't know yet",
    title: "Let you know",
    status: "pending"
}

// Record - contruct object type with specific keys and value type

type PageInfo = {
    title: string
    url: string
}

type Pages = "home" | "about" | "contact"

type RecordPages = Record<Pages, PageInfo>

const recordPages: RecordPages = {
   home: {title: "home", url: "/home"},
   about: {title: "about", url: "/about"},
   contact: {title: "contact", url: "/contact"}
}

// ReturnType - get return type of function
function createUser() {
    return {
        id: 1,
        name: "Joe Mockery",
        role: "admin"
    }
}

type UserType = ReturnType<typeof createUser>