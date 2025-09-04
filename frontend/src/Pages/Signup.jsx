import React, { useState } from "react";
import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { Bottomwarming } from "../components/Bottomwarning";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [successPopup, setSuccessPopup] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="bg-slate-300 h-screen flex justify-center"> 
      <div className="flex flex-col  justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
          <Heading label={"Sign up"} />
          <SubHeading label={"Enter your information to create an account"} />
          <InputBox onChange={e => {
            setFirstName(e.target.value);
          }} placeholder="John" label={"First Name"} />
          <InputBox  onChange={(e) => {
            setLastName(e.target.value);
          }} placeholder="Doe" label={"Last Name"} />
          <InputBox onChange={(e) => {
            setUserName(e.target.value);
          }} placeholder="abhishek@gmail.com" label={"Email"} />
          <InputBox onChange={(e) => {
            setPassword(e.target.value);
          }} placeholder="123456" label={"Password"} />

          <div className="pt-4">
            <Button onClick={async() => {
              try{
              const response = await axios.post("http://localhost:3000/api/v1/user/signUp",{
                userName ,
                firstName, 
                lastName ,
                password 
              });

              console.log("Signup response:", response.data);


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
            }} label={"Sign up"} />
          </div>
          <Bottomwarming 
            label={"Already have an account?"}
            buttonText={"Sign in"}
            to={"/signin"}
          />
        </div>
      </div>
       {successPopup && (
        <div className="absolute top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          ✅ User SignUp Successfully!
        </div>
      )}
    </div>
  );
};

export default Signup;
