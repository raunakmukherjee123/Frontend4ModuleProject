





import { useLocation } from "react-router-dom";
import "./second_page.css";



const Personal=()=>{
  
  // const location=useLocation();
  // const {userId,title,body,image}=location.state || {};
  // console.log("UserId is :",userId);
  // return(
  //   <div className="personal-container">
  //     <div className="information">
  //       <h2 style={{color:"white"}}>Details Page For Post With ID {userId}</h2>
  //     </div>
  //   </div>
  // )


  const location = useLocation();
  const { userId, title, body, image } = location.state || {};

  console.log("UserId is:", userId);
  console.log("Title is:", title);
  console.log("Body is:", body);
  console.log("Image is:", image);

  return (
    <div className="personal-container">
      <div className="information">
        <h2 style={{ color: "white" }}>Details Page For Post With ID {userId}</h2>
      </div>
      <div className="personal-image">
        <img src={image} alt="" />
      </div>
      <div className="personal-id">
        <h3>User Id : {userId}</h3>
      </div>
      <div className="personal-title">
        <h3>Title : {title}</h3>
      </div>
      <div className="personal-body">
        <h3>Body : {body}</h3>
      </div>
    </div>
  );
}
export default Personal;

// whatever I am sending as props through <Link>, nothing is being passed. Please check for the error