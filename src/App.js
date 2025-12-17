import { Route, Routes } from "react-router-dom"
import { Fragment } from "react";
import Home from "./components/layout/home";
import About from "./components/page/about";

function App() {
  return (
    <Fragment>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
    </Fragment>
  );
}

export default App;
