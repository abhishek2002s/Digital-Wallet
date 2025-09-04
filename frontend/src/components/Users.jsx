import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./Button";

export const Users = () => {
  const [users , setUsers] = useState([]);
  const [filter,setFilter] = useState("");
 
  useEffect(() => {
    async function fetchdata(){
      const res = await axios.get("http://localhost:3000/api/v1/user/bulk?filter=" + filter);
      setUsers(res.data.user);
    }
    fetchdata();
  },[filter]);

     return (
    <div className="px-4 sm:px-14">
      <div className="font-bold text-lg ">Users</div>
      <div className="my-2">
        <input
        onChange={(e) => setFilter(e.target.value)}
          type="text"
          placeholder="Search users..."
          className="border rounded border-slate-200 px-2 py-1 w-full"
        />
      </div>
      <div>
        {users.map(user => <User user = {user} />)}
      </div>
    </div>
  );
};

function User({ user }) {
  const navigate = useNavigate();
  return (
    <div className="w-full flex justify-between">
      <div className="flex justify-center items-center">
        <div className="rounded-full h-10 w-10 flex justify-center items-center bg-slate-300">
          <img
            src={`https://api.dicebear.com/9.x/initials/svg?seed=${user.firstName}`}
            className="h-[90%] w-[90%] rounded-full"
          />
        </div>
        <div className="font-medium text-sm ml-2">
          {user.firstName} {user.lastName}
        </div>
      </div>

      <div>
        <Button
          label={"Send Money"}
          onClick={(e) =>
            navigate(
              "/send?id=" +
                user._id +
                "&name=" +
                user.firstName +
                "_" +
                user.lastName
            )
          }
        />
      </div>
    </div>
  );
}