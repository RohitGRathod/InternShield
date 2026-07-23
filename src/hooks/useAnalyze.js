import Analyze from "../services/analyze.service"
import { useState, useEffect } from "react"

export default function useAnalyze() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [result, setResult] = useState(null)


    async function analyze_by_desc(data) {
        setLoading(true)
        try {
            
            const response = await Analyze.Analyze_by_desc(data)
            setResult(response)
            

        } catch (err) {
            setError(true)
        } finally {
            setLoading(false)
        }
    }

    async function analyze_by_url(url) {
        setLoading(true)
        try {
           
            const response = await Analyze.Analyze_by_url(url)
            setResult(response)
        } catch (err) {
            setError(true)
        } finally {
            setLoading(false)
        }
    }

    return {
        analyze_by_desc,
        analyze_by_url,
        loading,
        error,
        result,

    }
}
