import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useState } from "react";

export const FetchData = () => {
  const [liked, setLiked] = useState([]);
  const [comments, setComments] = useState({});
  const [commentInput, setCommentInput] = useState("");

  const products = useFetch("/products");

  const handleLikeBtn = (id) => {
    if (liked.includes(id)) {
      setLiked(liked.filter((item) => item !== id));
    } else {
      setLiked([...liked, id]);
    }
  };

  const handleShare = async(id)=>{
    const productURL = `${window.location.origin}/product/${id}`
    if(navigator.share){
      await navigator.share({
        title:"check product here..",
        url: productURL
      })
    }
  }


  const handleCommit = (e, id) => {
    e.preventDefault();

    const newComment = commentInput[id]?.trim();
    if(!newComment) return

    setComments((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), newComment],
    }));

    setCommentInput((prev) => ({
      ...prev,
      [id]: "",
    }));
  };

  const handleCommitInput = (e, id) => {
    setCommentInput((prev) => ({
      ...prev,
      [id]: e.target.value,
    }));
  };

  if (products.loading) return <h1>Loading..</h1>;
  if (products.error) return <h1>Error here..</h1>;

  return (
    <>
      {products?.data?.map((product) => (
        <div key={product.id} className="flex flex-row">
          <div>
            <h3>{product.category}</h3>
            <img src={product.image} alt={product.id} className="w-70 h-70" />
            <p>{product.title}</p>
            <p>₹{product.price}</p>
            <Link to={`/product/${product.id}`}>More Detail</Link>
            <button onClick={() => handleLikeBtn(product.id)}>
              {liked.includes(product.id) ? "❤️ Liked" : "🤍 Like"}
            </button>
            <br />
            <button onClick={()=>handleShare(product.id)}>Share</button>
            <form onSubmit={(e) => handleCommit(e, product.id)}>
              <input
                type="text"
                placeholder="write comment here.."
                value={commentInput[product.id] || ""}
                onChange={(e)=>handleCommitInput(e,product.id)}
              />
              <button type="submit">Add Comment</button>
            </form>
            <div>
              <h4>Comments:</h4>
              {comments[product.id]?.map((comment, index) => (
                <p key={index}>{comment}</p>
              ))}
            </div>
            <hr />
            <br />
          </div>
        </div>
      ))}
    </>
  );
};
