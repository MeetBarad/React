import { useContext,useState } from "react";
import { UserContext } from "../context/UserContext";

function Radio()
{
    const {username}=useContext(UserContext);
    const[color,setColor]=useState("White");

    return(
        <div className="radio-content">

        </div>
    );
}