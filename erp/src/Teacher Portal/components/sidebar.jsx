import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const collegeid = localStorage.getItem('collegeid');

  return (
    <div className='h-screen w-[18%] flex flex-col pt-0 gap-9 justify-center rounded-r-xl bg-black overflow-hidden pl-8'>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate('/home/')}
      >
        <p>Dashboard</p>
      </div>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate(`/home/personal/${collegeid}`)}
      >
        <p>Personal Details</p>
      </div>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate(`/home/exam/${collegeid}`)}
      >
        <p>Exam Results</p>
      </div>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate('/home/attendance')}
      >
        <p>Attendance Details</p>
      </div>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate('/home/timetable')}
      >
        <p>Time Table</p>
      </div>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate('/home/cumulative')}
      >
        <p>Cumulative Marks</p>
      </div>
      <div
        className="h-12 w-[80%] rounded-full pt-2.5 hover:bg-slate-600 text-white flex justify-center cursor-pointer"
        onClick={() => navigate('/')}
      >
        <p>Log out</p>
      </div>
    </div>
  );
};

export default Sidebar;
