import {analyze} from "./api.js"

export const reportInternship = async(data) => {
    const response = await analyze(data,"report-internship")
    return response
}