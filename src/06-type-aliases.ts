// Type Aliases
type Point = {
    x: number
        y: number
}

let point: Point = {
    x: 10,
    y: 20
}

// interfaces can merge if declared multiple times whereas types cannot 
interface Animal {
    name: string
}

interface Animal {
    age: number
}

interface Dog extends Animal {
    breed: string
}

let dog: Dog = {
    name: "tommy",
    age: 5,
    breed: "Golden retriever"
}

console.log(dog);
