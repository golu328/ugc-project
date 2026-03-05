import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SoftBackdrop from "./components/SoftBackdrop";
import Footer from "./components/Footer";
import LenisScroll from "./components/lenis";
import { Route, Routes } from "react-router-dom";
import Genetator from "./pages/Genetator";
import Result from "./pages/Result";
import MyGeneration from "./pages/MyGeneration";
import Community from "./pages/Community";
import Plans from "./pages/Plans";
import Loading from "./pages/Loading";


function App() {
  return (
    <>
      <SoftBackdrop />
      <LenisScroll />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/generate" element={<Genetator/>}/>
        <Route path="/result/:projectid" element={<Result/>}/>
        <Route path="/my-generations" element={<MyGeneration/>}/>
        <Route path="/community" element={<Community/>}/>
        <Route path="/plans" element={<Plans/>}/>
        <Route path="/loading" element={<Loading/>}/>
      </Routes>

      <Footer />
    </>
  );
}
export default App;
