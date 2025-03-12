import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signupbox from './components/signupbox.jsx';
import Homepg from './mainpage/homepg';
import Datbox from './components/datbox.jsx';
import Attendancecontext from './context/attendancecontext';
import Examcontext from './context/examcontext';
import PersonalDetailsContext from './context/personaldetailscontext';
import Timetablecontext from './context/timetablecontext';
import Cumulativecontext from './context/cumulativecontext';
import PieChart from './components/attendancepie.jsx';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from'react';

const App = () => {
  const { collegeid } = useParams();  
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
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Signupbox />} />
          <Route path='/home' element={<Homepg />} />
          <Route path='/home/dashboard/:collegeid' element={<Datbox />} />
          <Route path='/home/attendance' element={<Attendancecontext />} />
          <Route path='/home/exam/:collegeid' element={<Examcontext />} />
          <Route path='/home/personal/:collegeid' element={<PersonalDetailsContext />} />
          <Route path='/home/timetable' element={<Timetablecontext />} />
          <Route path='/home/cumulative' element={<Cumulativecontext />} />
          <Route path='/home/attendance/:collegeid' component={PieChart}/>
          
        </Routes>
      </Router>
    </div>
  );
}

export default App;
