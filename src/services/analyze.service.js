import { analyze, get_Internship } from './api'


const Analyze = {
    Analyze_by_desc: async (data) => {
        const response = await analyze(data, "analyze")
        return response
    },
    Analyze_by_url: async (url) => {
        const response = await analyze(url, "analyzer-url")
        return response
    },
    get_Internship: async (id) => {
        const response = await get_Internship(id)
        return response
    }
}
export default Analyze