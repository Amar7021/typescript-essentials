// Promises with Typescript

function getResult(id: number): Promise<{id: number, status: string}> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({id, status: "success"})
        }, 1000)
    })
}