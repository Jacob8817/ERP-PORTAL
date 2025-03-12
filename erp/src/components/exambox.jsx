import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Exambox = () => {
  const [subjectData, setSubjectData] = useState(null);
  const collegeid = localStorage.getItem('collegeid');
  const [marksData, setMarksData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:9000/api/subjectlist/${collegeid}`);
        setSubjectData(response.data[0]);
      } catch (error) {
        console.error("Error fetching subject data:", error);
      }
    };

    if (collegeid) { 
      fetchData();
    }
  }, [collegeid]);
if (collegeid) {
  return (
    <div className='h-screen w-screen bg-red-800'>
      <div
        className="bg-white flex flex-col w-[75%] mt-[10%] ml-[15%] rounded-xl"
    
      >
        <div className="bg-blue-600 h-[12%] rounded-t-xl text-slate-50 pl-[3%] pt-[1%] ">Exam Results</div>
        <div className="flex m-3 gap-[12%]">
          <div>Subject Code</div>
          <div>Subject Name</div>
          <div>Attained Marks</div>
          <div>Full Marks</div>
          <div>Highest Score</div>
        </div>
        <div className="h-0.5 bg-slate-300"></div>

        {subjectData && subjectData.subjectCode.map((code, index) => (
          <div key={index} className="flex m-3 gap-[12%]">
            <div>{code}</div>
            <div>{subjectData.subjectName[index]}</div>
            <div>{subjectData.attainedmarks[index] || 'N/A'}</div>
            <div>{subjectData.fullmarks[index] || 'N/A'}</div>
            <div>{subjectData.highestmarks[index] || 'N/A'}</div>
          </div>
        ))}

      </div>
    </div>
  );
}
if (collegeid =="TCSHS86767") {
  <div className='h-screen w-screen bg-blue-800'>
      <div
        className="bg-white flex flex-col w-[75%] mt-[10%] ml-[15%] rounded-xl"
    
      >
        <div className="bg-blue-600 h-[12%] rounded-t-xl text-slate-50 pl-[3%] pt-[1%] ">Exam Results</div>
        <div className="flex m-3 gap-[12%]">
          <div>Subject Code</div>
          <div>Subject Name</div>
          <div>Attained Marks</div>
          <div>Full Marks</div>
          <div>Highest Score</div>
        </div>
        <div className="h-0.5 bg-slate-300"></div>

        {subjectData && subjectData.subjectCode.map((code, index) => (
          <div key={index} className="flex m-3 gap-[12%]">
            <div>{code}</div>
            <div>{subjectData.subjectName[index]}</div>
            <div>{subjectData.attainedmarks[index] || 'N/A'}</div>
            <div>{subjectData.fullmarks[index] || 'N/A'}</div>
            <div>{subjectData.highestmarks[index] || 'N/A'}</div>
          </div>
        ))}

      </div>
    </div>
  

}

 
}

export default Exambox;
