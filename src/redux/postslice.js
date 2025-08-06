import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";

export const fetchData=createAsyncThunk('post/fetchData',async()=>{
  const res=await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
})

const postSlice=createSlice({
  name:"post",
  initialState:{
    // isLoading:false,
    data:[],
  },
  extraReducers:(builders)=>{
    builders.addCase(fetchData.pending,(state,action)=>{
      state.isLoading=true;
    })
    builders.addCase(fetchData.fulfilled,(state,action)=>{
      state.isLoading=false;
      state.data=action.payload;
    })
  }
});
export default postSlice.reducer;