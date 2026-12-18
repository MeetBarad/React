import { useState,useContext } from "react";
import { UserContext } from "../context/UserContext";

function Login()
{
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[message,setmessage]=useState("");
     
    const{setUsername:saveUsername}=useContext(UserContext);

    const handleLogin=(e)=>
    {
        e.preventDefault();
        if(username=="admin" && password=="admin")
        {
            saveUsername(username);
            setmessage("Login Sucessful!")
        }
        else{
            setmessage("Invalid Username And Password!");
        }
    };
    return(
        <div>
            <h2>Login Page</h2>
            <form onSubmit={handleLogin}>
                <label>Username:</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    required
                />
                <br/>
                <label>Password:</label>
                <input
                    type="text"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                />
                <br/>
                <button type="submit">Login</button>
            </form>
            <h>{message}</h>
        </div>
    );
}
export default Login;