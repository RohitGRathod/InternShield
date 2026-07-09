import {useState,useEffect} from 'react'
import Analyze from '../services/analyze.service'

export default function useGetInternship(id){
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState(false)
    const [result,setResult] = useState("")

    useEffect(()=>{
        async function getInternship(){
            try{
                const response = await Analyze.get_Internship(id)
                
                setResult(response)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        getInternship()
    }, [id])

    return {
        loading,
        error,
        result,
        
    }
}