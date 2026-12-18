import { createContext,useState } from "react";
export const UserContext=createContext();
function UserContext({childer})
{
    const[username,setUsername]=useState("");
    return(
        <UserContext.Provider value={{username,setUsername}}>
            {childer}
        </UserContext.Provider>
    )
}
export default UserContext;