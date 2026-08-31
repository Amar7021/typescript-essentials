// Enums
enum Direction {
    Up = 1,
    Down,
    Left,
    Right
}

let direction: Direction = Direction.Right

// Const enum (more performant)
const enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    Unauthorized = 401,
    NotFound = 404
}

function getApiStatus(status: HttpStatus): void {
    if (status === HttpStatus.OK) {
        console.log("Response Ok");
    } else {
        console.log("Something went wrong!!!");
        
    }
}

getApiStatus(200)