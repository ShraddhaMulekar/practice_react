const baseUrl = "https://fakestoreapi.com"

export const fetchAPI = async (endpoint)=>{
    try {
        const res = await fetch (`${baseUrl}${endpoint}`)
        if (!res.ok) {
            throw new Error("Something went wrong");
        }
        const data = await res.json()
    
        return data
    } catch (error) {
        return error
    }
}