import React from 'react';
import { assets } from '../assets/assets';

const Headhm = () => {
  return (
    <div className='h-14 w-screen flex flex-row gap-[25%] pt-3 justify-center  bg-slate-500 overflow-hidden fixed'>
      <img src={assets.logoboy} alt="" className='-ml-[-5%] -mt-[0.5%] h-[100%]' />
      <div className="">SunShine Foundation Higher Secondary School , Behala</div>
      <div className="">Logout and options buttons</div>

      
    </div>
  );
};

export default Headhm;