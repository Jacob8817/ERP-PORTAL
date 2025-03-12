import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/sidebar';
import Headhm from '../components/headhm';
import axios from 'axios';

const PersonalDetailsContext = () => {
  const { collegeid } = useParams();  
  const [studentDetails, setStudentDetails] = useState(null);
  localStorage.setItem('class', studentDetails?.personal_dat?.class);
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
    <>
      <Headhm />
      <div className="flex flex-row bg-slate-600 overflow-none">
        <Sidebar />
        <div className="overflow-hide flex flex-col w-[100%] h-screen bg-blue-100 pl-[10%] pt-[3%]">
          <div className="h-[100%] w-[90%] overflow-y-scroll no-scrollbar">
            
            {/* General Details */}
            <div className="h-[62%] w-[60%] ml-[20%] mt-[5%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
              <div className="h-[12%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
                <p>General Details</p>
              </div>
              <div className="p-3 mt-4 pl-9"><p>Student Name: {studentDetails?.stud_name}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Student Id: {studentDetails?.dashboard_dat?.stud_id}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Official Mail: {studentDetails?.dashboard_dat?.official_mail}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Batch: {studentDetails?.personal_dat?.batch}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Class: {studentDetails?.personal_dat?.class}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Section: {studentDetails?.personal_dat?.section}</p></div>
            </div>

            {/* Personal Details */}
            <div className="h-[42%] w-[60%] ml-[20%] mt-[5%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
              <div className="h-[15%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
                <p>Personal Details</p>
              </div>
              <div className="p-3 mt-4 pl-9"><p>Date of Birth: {studentDetails?.personal_dat?.dob}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Gender: {studentDetails?.personal_dat?.gender}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Blood Type: {studentDetails?.dashboard_dat?.blood}</p></div>
            </div>

            {/* Parent Details */}
            <div className="h-[45%] w-[60%] ml-[20%] mt-[5%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
              <div className="h-[13%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
                <p>Parent Details</p>
              </div>
              <div className="p-3 mt-4 pl-9"><p>Father Name: {studentDetails?.personal_dat?.father}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Mother Name: {studentDetails?.personal_dat?.mother}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Parent mail Id: {studentDetails?.personal_dat?.guardian_mail}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Parent Contact No.: N/A</p></div>
            </div>

            {/* Residence Information */}
            <div className="h-[45%] w-[60%] ml-[20%] mt-[5%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
              <div className="h-[13%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
                <p>Residence Information</p>
              </div>
              <div className="p-3 mt-4 pl-9"><p>Permanent Address: {studentDetails?.personal_dat?.PermanentAddress}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Current Address: {studentDetails?.personal_dat?.CurrentAddress}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Personal Mail: {studentDetails?.personal_dat?.PersonalMail}</p></div>
              <div className="h-[0.2%] mt-3 w-[90%] ml-[5%] bg-slate-400"></div>
              <div className="p-3 pt-3 pl-9"><p>Parent Mail: {studentDetails?.personal_dat?.guardian_mail}</p></div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default PersonalDetailsContext;
