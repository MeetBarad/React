import { UserContext } from "../context/UserContext";
import { useContext } from "react";
function About()
{
    const{username}=useContext(UserContext);
    return(
        <div>
            <h2>About Us</h2>
            <h3>Welcome {username || "Guest"}!</h3>
            <p>This is a React Application Developed Using Context API and React Router</p>
        </div>
    );
}
export default About;