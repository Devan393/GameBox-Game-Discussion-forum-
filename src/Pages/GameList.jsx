// import { useState } from "react";
// import GameCard from "../Components/GameCard";
// import GameData from "../Data/GameData";
// import { useNavigate } from "react-router";



// const GameList = () =>{


//     const listStyles ={
//     display: "grid",
//    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
//    gap: "20px",
//    padding: "20px",
//    maxWidth: "1400px",
//    margin: "0 auto"
//   }


//     const [cardData,setcardData] = useState(GameData)
//     const navigate=useNavigate()


//     return <div style={listStyles}>
//         {/* <Game heading="Elden" /> */}
//        {/* { cardData.map(Game=> <GameCard heading={Game.heading} genre={Game.genre} />) } */}
//        {/* <button onClick={()=> navigate("/addGame")}>AddGame +</button> */}
//        {cardData.map((game) => ( <GameCard key={game.id} id={game.id} heading={game.heading} genre={game.genre}  />))}
//     </div>
    
// }

// export default GameList


import { useState } from "react"
import GameCard from "../Components/GameCard"
import GameData from "../Data/GameData"
import { useNavigate } from "react-router"

const GameList = () => {
  const [cardData, setCardData] = useState(GameData)
  const [selectedGenre, setSelectedGenre] = useState("All")
  const navigate = useNavigate()

  const listStyles = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    padding: "20px",
    maxWidth: "1400px",
    margin: "0 auto",
  };


  const allGenres = ["All", ...new Set(GameData.flatMap((g) => g.genre))]


  const filteredData =
    selectedGenre === "All"
      ? cardData
      : cardData.filter((g) => g.genre.includes(selectedGenre));

  return (
    <div>
      <div style={{ textAlign: "center", margin: "20px" }}>
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="filterDropdown"
        >
          {allGenres.map((genre, idx) => (
            <option key={idx} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div style={listStyles}>
        {filteredData.map((game) => (
          <GameCard key={game.id} id={game.id} heading={game.heading} genre={game.genre} img={game.img}/>
          )
          )
          }
      </div>
    </div>
  );
};

export default GameList;
