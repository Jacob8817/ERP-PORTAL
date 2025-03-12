import React from 'react';
import { assets } from '../assets/assets';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
const Datbox = () => {
  const collegeid = localStorage.getItem('collegeid');
  const [studentDetails, setStudentDetails] = useState(null);

  useEffect(() => {
    const fetchStudentDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:9000/api/${collegeid}`);
        setStudentDetails(response.data);
      } catch (error) {
        console.error("Error fetching student details:", error);
      }
    };
    fetchStudentDetails();
  }, [collegeid]);  

  return (
    <div className='h-screen bg-slate-100 w-screen flex pt-[5%] gap-9 justify-center flex-row '>
      <div className="h-[50%] w-[45%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
        <div className="h-[13%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
          <p>Dashboard</p>
        </div>
        
        <div className="p-3 mt-4 pl-9"><p>Student Name: {studentDetails?.stud_name}</p></div>
        <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] justify-center bg-slate-400"></div>
        <div className="p-3 pt-3 pl-9"><p>Student Id: {studentDetails?.dashboard_dat?.stud_id}</p></div>
        <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] justify-center bg-slate-400"></div>
        <div className="p-3 pt-3 pl-9"><p>Official Mail: {studentDetails?.dashboard_dat?.official_mail}</p></div>
        <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] justify-center bg-slate-400"></div>
        <div className="p-3 pt-3 pl-9"><p>Blood Type: {studentDetails?.dashboard_dat?.blood}</p></div>
      </div>
      
      <div className="h-[40%] w-[20%] rounded-xl bg-white shadow-xl border-2 border-blue-400 flex flex-column  pl-9">
         <img src={assets.boyy} className='h-[50%] w-[65%] rounded-full ml-5 mt-5' alt="" />
         <p className='mt-[100%] -ml-[65%] text-blue-700'>Current Status : Active</p>
      </div>
    </div>
  );
}

export default Datbox;
