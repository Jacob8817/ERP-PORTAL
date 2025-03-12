import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { assets } from '../assets/assets';

function Signup() {
  const navigate = useNavigate();
  const [collegeId, setCollegeID] = useState('');
  const [password, setPassword] = useState('');
  const [termsAndConditions, setTermsAndConditions] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!termsAndConditions) {
      alert('Please accept the terms and conditions');
      return;
    }

    try {
      const response = await axios.post('http://localhost:9000/api/authenticate', {
        _id: collegeId,
        password: password,
      });

      if (response.status === 200) {
        console.log('Authentication successful', response.data);
        localStorage.setItem('collegeid', collegeId);
        navigate('/home');
      }
    } catch (error) {
      console.error('Error during authentication', error);
      alert('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className='h-screen flex justify-center pr-[25%] bg-gradient-to-r from-slate-700 to-slate-600'>
      <div className='h-[80%] w-[90%] bg-slate-800 flex flex-row mt-8 ml-[40%] rounded-xl p-5 gap-6'>
        <div className="flex flex-col md:flex-row h-full w-full">
          <img 
            src={assets.valley_image} 
            className='h-[50%] md:h-[100%] w-full md:w-[50%] bg-slate-100 rounded-2xl object-cover' 
            alt="Valley"
          />
          <div className="h-full w-full md:w-[50%] flex flex-col p-5 md:pl-9 md:pt-5">
            <h1 className='text-3xl text-white font-bold'>Create an Account</h1>
            <p className='text-sm md:text-[70%] mt-2 text-white'>
              Already have an account? <a className='text-blue-400 hover:underline' href="">Log in</a>
            </p>
            <form onSubmit={handleSignup}>
              <input 
                className='h-8 w-full md:w-[82.3%] bg-slate-700 mt-4 rounded pl-3 text-white text-xs' 
                type="text" 
                placeholder="College Id" 
                value={collegeId}
                onChange={(e) => setCollegeID(e.target.value)}
              />
              <input 
                className='h-8 w-full md:w-[82.3%] bg-slate-700 mt-4 rounded pl-3 text-white text-xs' 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className='flex items-center mt-8'>
                <input 
                  className='h-3 w-3 bg-black rounded' 
                  type="checkbox" 
                  checked={termsAndConditions}
                  onChange={() => setTermsAndConditions(!termsAndConditions)}
                />
                <p className='text-xs ml-2 text-white'>
                  I agree to the <a className='text-blue-400 hover:underline' href="">Terms and Conditions</a>
                </p>
              </div>
              <button 
                type="submit"
                className='h-[18%] w-full md:w-[82%] bg-violet-900 hover:bg-violet-400 mt-7 rounded text-white'>
                Signup
              </button>
            </form>
            <div className='flex flex-row items-center mt-8'>
              <div className='h-1 w-[30%] border-t border-white'></div>
              <p className='text-xs mx-2 text-white'>Or Register With</p>
              <div className='h-1 w-[30%] border-t border-white'></div>
            </div>
            <div className='flex flex-row gap-2 mt-8'>
              <div className='h-7 w-full md:w-[40%] bg-black rounded flex items-center justify-center gap-2'>
                <img className='h-[70%]' src={assets.google_image} alt="Google" />
                <a className='text-white text-sm' href="">Google</a>
              </div>
              <div className='h-7 w-full md:w-[40%] bg-black rounded flex items-center justify-center gap-2'>
                <img className='h-[70%]' src={assets.apple_image} alt="Apple" />
                <a className='text-white text-sm' href="">Apple</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
