import { useState } from "react"
import { useNavigate } from "react-router"
import GameData from "../Data/GameData"


const AddGame = () =>{


    const [cardTitle,setcardTitle] = useState("")
    const [cardGenre,setcardGenre] = useState("")
    const [cardData,setcardData] = useState([])
    const navigate = useNavigate()

    const addgameBtnHandler = () =>{
        var newCard = {
            heading: cardTitle,
            genre: cardGenre
        }

        navigate("/GameList")

        // const tempCards = [...cardData,newCard]
        // setcardData(tempCards)
        // console.log(cardData)
    }
    
    
    
    return <div>
        <label htmlFor="gameHeading">Name</label>
        <input type="text" id="gameHeading" onChange={e=>setcardTitle(e.target.value)}/>

        <label htmlFor="gameGenre">Genre</label>
        <input type="text" id="gameGenre" onChange={e=>setcardGenre(e.target.value)}/>
        <button onClick={addgameBtnHandler}>Add Game</button>

    </div>
}

export default AddGame
