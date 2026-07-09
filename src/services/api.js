const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
export async function analyze(data,endpoint){
    
    const response = await fetch(
        `${API_BASE_URL}/${endpoint}`,{
            method:'POST',
            headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
        }
    );
    
    const result = await response.json()
    console.log("result at service",result)
    return result
}
export async function get_Internship(id){
    const response = await fetch(
        `${API_BASE_URL}/analyze?id=${id}`,{
            method:'GET',
            headers: {
            "Content-Type": "application/json"
        }
        }
    );
    return response.json()
}