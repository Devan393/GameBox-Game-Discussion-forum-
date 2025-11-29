import { useNavigate } from "react-router"
import "../Styles/navbar.css"


 const Navbar = () =>{

    const Navigate = useNavigate()

    const NavBtnHandler = (e) =>{
        Navigate("/" + e.target.value)
    }




    return <div className="navbar">
        <button onClick={NavBtnHandler} value="home">Homepage</button>
        <button onClick={NavBtnHandler} value="gamelist">GameList</button>
        <button onClick={NavBtnHandler} value="profile">Profile</button>
    </div>
}

export default Navbar