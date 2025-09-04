import axios from "axios"
import { useState } from "react";
import { useEffect } from "react"

export function Balance() {
    const [balance, setbalance] = useState(1000);

    useEffect(() => {
        async function fetchdata(){
        const response  =   await  axios.get("http://localhost:3000/api/v1/account/balance",{
                 headers: {
                        Authorization:
                          "Bearer " + localStorage.getItem("token"),
                      },
            })
                setbalance(Math.round(response.data.balance));
        }
        fetchdata();
    },[balance]);
    return <div>
        <div className="flex px-4 sm:px-14 my-8">
                <div className="font-bold text-lg">Your Balance</div>
                <div className="text-lg font-semibold ml-4">Rs {balance}</div>
        </div>
    </div>
}