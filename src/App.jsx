import {Navbar,Footer} from "./components/export";
import { Routes,Route } from "react-router-dom";
import {Movies,TVshow,Genres} from "./pages/export"


function App() {

  return (
    <div className="bg-(--color-white) overflow-hidden">
      <Navbar />
      <Routes>
        <Route path="/" element={<Movies />} />
        <Route path="/TVshow" element={<TVshow />} />
        <Route path="/Genres" element={<Genres />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
