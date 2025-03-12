import React from 'react'
import Sidebar from '../components/sidebar'
import Headhm from '../components/headhm'
import Barchart from '../components/attendancebar'
import Piechart from '../components/attendancepie'
import axios from 'axios'

const attendancecontext = () => {
   
  return (
    <>
    <Headhm/>
  <div className="flex flex-column ">

    
   <Sidebar/>
   <div className="flex flex-row ">
    
    <div className="overflow-scroll no-scrollbar">
      
    </div>
    <div className="h-[45%] w-[35%] mt-[8%] ml-[9%] -mr-[2%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
        <div className="h-[13%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
          <p>Course Wise Attendance</p>
        </div>
        <Barchart/>
      
        
        
      </div>
      <div className="h-[45%] w-[38%] mt-[8%] ml-[15%] bg-white rounded-xl border-blue-500 border-2 shadow-xl">
        <div className="h-[13%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
          <p> Attenda</p>
        </div>
        <Piechart/>
      
        
        
      </div>
     
      
      
  </div>
 
      
    </div>
    
    </>
    
  )
}

export default attendancecontext