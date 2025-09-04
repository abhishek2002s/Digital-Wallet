import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const SendMoney = () => {
  const [searchParams] = useSearchParams();
  const [amount, setAmount] = useState(0);
  const [successPopup, setSuccessPopup] = useState(false);
  const navigate = useNavigate();

  const id = searchParams.get("id");
  const name = searchParams.get("name");

  return (
    <div className="flex justify-center h-screen bg-gray-100">
      <div className="h-full flex flex-col justify-center">
        <div className="border h-min text-card-foreground max-w-md p-4 space-y-8 w-96 bg-white shadow-lg rounded-lg">
          <div className="flex flex-col space-y-1.5 p-6">
            <h2 className="text-3xl font-bold text-center">Send Money</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-2xl text-white">
                  {name[0].toUpperCase()}
                </span>
              </div>
              <h3 className="text-2xl font-semibold">{name}</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-78:"
                  for="amount"
                >
                  Amount (in Rs)
                </label>

                <input
                  onChange={(e) => setAmount(e.target.value)}
                  type="number"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  id="amount"
                  placeholder="Enter amount"
                />
              </div>

              <button
                onClick={() => {
                  const token = localStorage.getItem("token");
                  console.log("Token from localStorage:", token);
                  axios.post(
                    "http://localhost:3000/api/v1/account/transfer",
                    {
                      to: id,
                      amount,
                    },
                    {
                      headers: {
                        Authorization:
                          "Bearer " + localStorage.getItem("token"),
                      },
                    }
                  );

                  setSuccessPopup(true);

                  setTimeout(() => {
                    setSuccessPopup(false);
                    navigate("/dashboard");
                  }, 2000);
                }}
                className="justify-center w-full rounded-md text-sm font-medium text-white bg-green-500 h-10 px-4 py-2"
              >
                Initiate Transfer
              </button>
            </div>
          </div>
        </div>
      </div>

      {successPopup && (
        <div className="absolute top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          ✅ Money Sent Successfully!
        </div>
      )}
    </div>
  );
};

export default SendMoney;
