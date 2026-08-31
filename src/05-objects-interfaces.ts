interface User {
    name: string,
    role: string,
    id: number,
    skills: [string, string]
}

const user: User = {
    name: "Joe Mockery",
    role: "Software Engineer",
    id: 1,
    skills: ["Python", "Javascript"]
}

console.log(user)

// Objects with optional key
interface Employee {
    name: string,
    role: string,
    email?: string,
    readonly id: number
}

const employee: Employee = {
    name: "Joe Mockery",
     role: "Software Engineer",
    id: 1
}

// employee.id = 2

// Objects with methods
interface Person {
    name: string,
    intro(): string
}

const person: Person = {
    name: "Steve Rogers",
    intro() {
        return `My name is ${this.name}`
    }
}

console.log(person.intro())