import { useEffect } from "react";
import "./home.css";
import {useDispatch, useSelector} from "react-redux";
import { fetchData } from "../../redux/postslice";
import PostCart from "../../components/post-cart/post-cart";
const Home=()=>{
  let state=useSelector(state=>state);
  let arr=state.post.data;
  let dispatch=useDispatch();
 console.log(arr);
 useEffect(()=>{
   dispatch(fetchData());
 },[]);
  return(
    <>
    {arr.length===0 && (
         <h1 style={{color:"white",textAlign:"center"}}>Loading..........</h1>
    )}
    {arr.length>0 && (
      <div className="home-container">
      {arr.map((item)=>(
        <PostCart userId={item.userId} key={item.id} title={item.title} body={item.body} />
      ))}
    </div>
    )}
    
    </>
    
   
  )
}
export default Home;