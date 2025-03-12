import React from 'react';
import Sidebar from '../components/sidebar';
import Headhm from '../components/headhm';
import Exambox from '../components/exambox';

const ExamContext = () => {
  return (
    <>
      <Headhm />
      <div className="flex flex-row h-screen w-screen">
        <Sidebar />
        <Exambox />
      </div>
    </>
  );
}

export default ExamContext;
