// import { useParams } from "react-router-dom";
// import GameData from "../Data/GameData";
// import "../Styles/gameDetails.css"


// const GameDetail = () => {
//   const { id } = useParams(); 
//   const gameId = Number(id);
//   const game = GameData.find(g => g.id === gameId);

//   if (!game) {
//     return <h2>Game not found!</h2>;
//   }

//   return (
//     <div className="GameDetail">
//       <h2>{game.heading}</h2>
//       <img src={game.img} alt={game.heading} />
//       <p>{game.genre.join(", ")}</p>
//     </div>
//   );
// };

// export default GameDetail;

import { useState } from "react";
import { useParams } from "react-router-dom";
import GameData from "../Data/GameData";
import "../Styles/gameDetails.css";

const GameDetail = () => {
  const { id } = useParams();
  const gameId = Number(id);
  const game = GameData.find((g) => g.id === gameId);


  const [comments, setComments] = useState([]);

  if (!game) {
    return <h2>Game not found!</h2>;
  }


  const addComment = (e) => {
    e.preventDefault();
    const text = e.target.comment.value.trim();
    if (!text) return;

    const newComment = {
      id: Date.now(),
      text,
      up: 0,
      down: 0,
    };

    setComments((prev) => [...prev, newComment]);
    e.target.reset();
  };


  const handleVote = (id, type) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              up: type === "up" ? c.up + 1 : c.up,
              down: type === "down" ? c.down + 1 : c.down,
            }
          : c
      )
    );
  };

  return (
    <div className="GameDetail">
      <h2>{game.heading}</h2>
      <img src={game.img} alt={game.heading} />
      <p>{game.genre.join(", ")}</p>

      <form onSubmit={addComment} className="commentForm">
        <input
          type="text"
          name="comment"
          placeholder="Write a comment..."
        />
        <button type="submit">Post</button>
      </form>

      {/* Comment List */}
      <div className="commentList">
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="commentCard">
              <p>{c.text}</p>
              <div className="voteBtns">
                <button onClick={() => handleVote(c.id, "up")}>
                  ^ {c.up}
                </button>
                <button onClick={() => handleVote(c.id, "down")}>
                  ⌄ {c.down}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GameDetail;

