import "../Styles/cardStyle.css";
import { Link, useNavigate } from "react-router-dom";

const GameCard = ({ id, heading, genre }) => {
  const navigate=useNavigate()

  const onClickHandler = () =>{
    navigate(`/gamelist/${id}`)
  }
  return (
    <div onClick={onClickHandler} className="Gamecard">
      <h3>{heading}</h3>
      <p>{genre.join(", ")}</p>
      {/* <Link to={`/gamelist/${id}`}>View Game</Link> */}
    </div>
  );
};

export default GameCard;
