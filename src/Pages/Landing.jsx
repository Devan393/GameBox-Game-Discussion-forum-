// import { useNavigate } from "react-router"
// import "../Styles/landing.css"


// const Landing = () =>{
//     const navigate = useNavigate()
//     return <div className="landing">
//         <h1>Gamebox</h1>
//         <h2>Welcome to GameBox – your hub for gamers! Discover new titles, 
//             share reviews, debate strategies, and connect with players worldwide 
//             in our lively discussion forum.</h2>
//         <button onClick={()=>navigate("/home")}>Get Started!</button>

//     </div>
// }

// export default Landing


import { useNavigate } from "react-router"
import "../Styles/landing.css"
import { useState } from "react"

const Landing = () => {
    const navigate = useNavigate()
    const [name, setName] = useState("")

    const handleGetStarted = () => {
        if (name.trim()) {
            navigate("/home", { state: { userName: name } })
        } else {
            alert("Please enter your name!")
        }
    }

    return (
        <div className="landing">
            <h1>Gamebox</h1>
            <h2>Welcome to GameBox 🎮 your hub for gamers! Discover new titles, 
                share reviews, debate strategies, and connect with players worldwide
                in our lively discussion forum.</h2>
            
            <div className="name-input">
                <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            
            <button onClick={handleGetStarted}>Get Started!</button>
        </div>
    )
}

export default Landing