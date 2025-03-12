import React from 'react';
import Headhm from '../components/headhm';
import Sidebar from '../components/sidebar';

const Tmtble = () => {
  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM'];

  const timetable = {
    Monday: ['Math', 'English', 'Physics', 'Chemistry', 'Biology', 'History', 'PE'],
    Tuesday: ['English', 'Math', 'Geography', 'History', 'Art', 'Chemistry', 'Music'],
    Wednesday: ['Biology', 'PE', 'Math', 'English', 'Physics', 'Geography', 'History'],
    Thursday: ['Chemistry', 'Biology', 'Math', 'English', 'Physics', 'Art', 'PE'],
    Friday: ['Math', 'English', 'Physics', 'Chemistry', 'Biology', 'History', 'Music'],
  };

  return (
    <>
      <Headhm />
      <div className="flex flex-row">
        <Sidebar />
        <div className="h-[90%] w-[70%] bg-white rounded-xl border-blue-500 border-2 shadow-xl ml-[5%] mt-[10%]">
          <div className="h-[13%] w-[100%] bg-blue-700 rounded-t-xl text-white p-3 pl-9">
            <p>Dashboard</p>
          </div>
          
          <div className="grid grid-rows-6 grid-cols-8 gap-2 h-full w-[90%] mt-[1%] ml-[5%]">
            <div className="bg-gray-200 p-2"></div>
            {timeSlots.map((time, index) => (
              <div key={index} className="bg-gray-200 p-2 text-center font-bold">
                {time}
              </div>
            ))}
            {weekdays.map((day, rowIndex) => (
              <React.Fragment key={rowIndex}>
                <div className="bg-gray-100 p-2 text-center font-bold">{day}</div>
                {timetable[day].map((subject, colIndex) => (
                  <div key={colIndex} className="bg-white p-2 border border-gray-300 text-center">
                    {subject}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Tmtble;
