import {BrowserRouter, Route, Routes} from "react-router-dom";
import './App.css'
import Home from "./pages/home/home";
import Nav from "./components/nav/nav";
import Personal from "./pages/second_page/second_page";

function App() {
  return (
    <>
    {/* <Home /> */}
      <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/item/:userId" element={<Personal />}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
