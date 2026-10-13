import React, { useState, useContext, useEffect } from 'react'
import { FormContext } from '../context/FormContext'
import { toast } from 'react-hot-toast'

import useReportInternship from '../hooks/useReportInternship'
import "../App.css"

const Report_internship = () => {

    const [selectedReasons, setSelectedReasons] = useState([]);//For storing reasons

    const [internshipInfo, setInternshipinfo] = useState({
        companyName: "",
        desc: "",
        reasons: []
    });
    const { loading, error, result, report_internship } = useReportInternship()
    const { setIsFormOpen } = useContext(FormContext)

    const reasons = [
        "Registration Fee",
        "Fake Company",
        "No Interview",
        "Misleading Description",
        "Fake Website",
        "Other"
    ];
    const handleChange = (e) => {
        const { name, value } = e.target;
        setInternshipinfo({
            ...internshipInfo,
            [name]: value
        });
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const payload = { ...internshipInfo, reasons: [...selectedReasons] };
            await report_internship(payload)
            toast.success("Successfully Reported")

        } catch (error) {
            toast.error("Error occured")
        }
        finally {
            setInternshipinfo({
                companyName: "",
                desc: "",
                reasons: []
            });
            setSelectedReasons([]);

        }

    }

    //To add or remove the reasons
    const handleReasonClick = (reason) => {
        if (selectedReasons.includes(reason)) {
            setSelectedReasons(
                selectedReasons.filter((item) => item !== reason)
            );
        } else {
            setSelectedReasons([...selectedReasons, reason]);
        }
    };

    return (
        <div className='mt-10 text-[#F5F5F5]'>
            <form action="" className='w-90 md:100 lg:120 h-160 p-3 rounded-2xl shadow-2xl flex flex-wrap justify-center items-center border border-[rgba(226,180,96,.15)] bg-linear-to-br from-[#050816] via-[#080c1966] to-[#0b1224b3] '
                onSubmit={handleSubmit}
            >
                {/* Company name */}
                <div className='w-full h-fit flex gap-2 flex-wrap'>
                    <label htmlFor="companyName" className='text-sm font-semibold'>Company Name*</label>
                    <input type="text" name='companyName' placeholder='Enter company name' value={internshipInfo.companyName} className='w-full p-5 border-2 border-[#003559] focus:outline-2  focus:outline-offset-2 focus:outline-[#0353a4] rounded' onChange={handleChange} required />
                </div>

                {/* Description */}
                <div className='w-full h-fit flex gap-1 flex-wrap'>
                    <label htmlFor="desc" className='text-sm font-semibold'>Description*</label>
                    <textarea type="text" name='desc' placeholder='Tell us what happened' value={internshipInfo.desc} className='w-full p-5 border-2 border-[#003559] focus:outline-2  focus:outline-offset-2 focus:outline-[#0353a4] rounded' onChange={handleChange} required />
                </div>

                {/* Reasons pill buttons */}
                <div className="flex flex-wrap gap-3">
                    {reasons.map((reason) => (
                        <button
                            key={reason}
                            type="button"
                            onClick={() => handleReasonClick(reason)}
                            className={`px-4 py-2 rounded-full border transition
                                ${selectedReasons.includes(reason)
                                    ? "bg-[#e2b460]  text-black border-[#e2b460]"
                                    : "bg-transparent text-gray-300 border-gray-600 hover:border-[#e2b460]"
                                }`}
                        >
                            {reason}
                        </button>
                    ))}
                </div>

                {/* Submit and cancel buttons */}
                <div className='w-full flex justify-center items-center gap-5'>
                    <button className={`w-fit px-8 py-4 bg-[#e2b460] hover:bg-[#c6963f] text-[#111827] rounded-xl font-semibold disabled ${loading ? "cursor-not-allowed opacity-50" : ""}`} type='submit'> {loading ? "Reporting..." : "Report"}</button>
                    <button className='w-fit px-8 py-4 border border-[#374151] hover:bg-[#DC2626] rounded-xl font-semibold ' type='button' onClick={() => setIsFormOpen(false)}>Cancel</button>
                </div>
            </form>

        </div>
    )
}

export default Report_internship
