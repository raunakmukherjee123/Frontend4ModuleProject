import { Link } from "react-router";
import "./post-cart.css";

const PostCart = ({ userId, title, body }) => {
  let image = `https://picsum.photos/200?random=${userId}`;
  let link = `/item/${userId}`;
  return (
    <div className="cart-container">
      <div className="cart-image">
        <img src={image} alt="" />
      </div>

      <div className="cart-details">
        <div className="userId-title">
          <h4>User ID: {userId}</h4>
          <h4>
            Title: {title.length > 10 ? title.slice(0, 10) + "...." : title}
          </h4>
        </div>

        

        <div className="body">
          <h4>
            Body:{" "}
            {body ? (
              <>
                {body.slice(0, 50)}
                <br/>
                <Link style={{textDecoration:"none"}} to={link} state={{ userId:userId,title:title,body:body,image:image }} >
                  <span style={{ color: "white", cursor: "pointer" }}> Read More...</span>
                </Link>
              </>
            ) : (
              "No Body"
            )}
          </h4>
        </div>
      </div>
    </div>
  );
};
export default PostCart;
