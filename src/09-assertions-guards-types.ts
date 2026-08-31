// Assertions & Guard Types

// Type Assertion
let someValue: unknown = "This is a random string"
let stringLength = (someValue as string).length
// OR
let stringLength2 = (<string>someValue).length


// Type Guards
function processValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase())
    } else {
        console.log(value.toFixed(2));
    }
}

processValue("random string")