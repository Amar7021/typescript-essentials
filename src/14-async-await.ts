// Async/Await types with Typescript

async function getApiData<T>(url: string): Promise<T> {
    const response = await fetch(url)
    const result = await response.json()
    return result
}




