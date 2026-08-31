// Union/ Intersection Types


// Union
type Direction = "north" | "south" | "west" | "east"

let direction: Direction = "south"

function showDirection(direction: Direction): void {
    console.log(direction);
}

showDirection("south")

interface Dog {
    name: string
}

interface DogProp {
    breed: string
}

type DogType = Dog & DogProp

let animalDog: DogType = {
    name: "myHusky",
    breed: "Husky"
}

type NewA = {
    id: number
} 

type NewB = {
    isAdmin: boolean
}

type NewC = NewA & NewB

let newC: NewC = {
    id: 10,
    isAdmin: false
}