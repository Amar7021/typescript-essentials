// Primitives
const userName: string = "Joe Mockery"
const age: number = 20
const isAdmin: boolean = true

// Arrays
const numbers: number[] = [1, 2, 3, 4]
const string: string[] = ["steve", "tony", "bruce"]
const object: { name: string, isAdmin: boolean }[] = [{ name: "Joe", isAdmin: true }, { name: "Steve", isAdmin: false }]

// Tuples
const tupleArr: [string, number] = ["Joe Mockery", 20]

enum Color {
    Orange,
    Yellow,
    Red
}

const color: Color = Color.Yellow

// Any (avoid when possible)
let randomValue: any = "Anonymous"
randomValue = 10
randomValue = false

// Unknown (safer than any)
let someValue: unknown;
someValue = 10
someValue = true

// Void (for functions that don't return)
function greetings(message: string): void {
    console.log(message)
}

// Null & Undefined
let nullValue: null = null
let undefinedValue: undefined = undefined
