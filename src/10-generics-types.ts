// Generic types

function getValue<T>(arr: T[]):T | undefined {
    return arr[0]
}

let numEl = getValue([10, 20])
let stringEl = getValue(["Steve", "Bruce"])

// Generic interfaces
interface SomeObj<K, V> {
    key: K;
    value: V
}

let newObj: SomeObj<string, number> = {
    key: "randomKey",
    value: 15
}