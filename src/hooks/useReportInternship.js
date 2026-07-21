import { useState,useEffect } from "react";
import { reportInternship } from "../services/report_internship.service";

export default function useReportInternship(){
    const [loading,setLoading] = useState(false)
    const [result,setResult] = useState(null)
    const [error,setError] = useState(false)

    
    async function report_internship(data){
        setLoading(true)
        try{
        const response = await reportInternship(data)
        
        setResult(response)
        }
        catch(error){
            setError(true)
        }
        finally{
            setLoading(false)
        }
        
    }
    
    return {
        loading,
        result,
        error,
        report_internship
    }
}