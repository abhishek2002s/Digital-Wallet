import React, { useState } from 'react'
import { Heading } from '../components/Heading';
import { SubHeading } from '../components/SubHeading';
import { InputBox } from '../components/InputBox';
import { Button } from '../components/Button';
import { Bottomwarming } from '../components/Bottomwarning';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signin = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [successPopup, setSuccessPopup] = useState(false);
  const navigate = useNavigate();

   return (
      <div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col  justify-center">
          <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
            <Heading label={"Sign in"} />
            <SubHeading label={"Enter your information to create an account"} />
            <InputBox onChange={(e) => {
              setUserName(e.target.value)
            }} placeholder="abhishek@gmail.com" label={"Email"} />
            <InputBox onChange={(e) => {
              setPassword(e.target.value);
            }} placeholder="123456" label={"Password"} />
  
            <div className="pt-4">
              <Button onClick={async() => {
                try{

                  const response = await  axios.post("http://localhost:3000/api/v1/user/signIn",{
                    userName,
                    password
                  });
                  
                  localStorage.setItem("token", response.data.token);
                  setSuccessPopup(true);

                   setTimeout(() => {
                    setSuccessPopup(false);
                    navigate("/dashboard");
                  }, 2000);
                }
               catch(err){
              console.error("Signup error:", err.response?.data || err.message);
            }
               
              }} label={"Sign in"} />
            </div>
            <Bottomwarming
              label={"Don't have an account?"}
              buttonText={"Sign up"}
              to={"/signup"}
            />
          </div>
        </div>
         {successPopup && (
        <div className="absolute top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          ✅ User Login Successfully!
        </div>
      )}
      </div>
    );
}

export default Signin