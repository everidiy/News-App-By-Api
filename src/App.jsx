import { useState } from "react";

import Filters from "./components/Filters"
import LinesOfNews from "./components/LinesOfNews"
import Seacrh from "./components/Search"
import Page from "./components/Page.jsx"

import './styles/App.css'

const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;
const TAGS = ["IT", "AI", "Web", "Security", "Policy"];

function App() {
  const [activeTag, setActiveTag] = useState("IT")
  const [page, setPage] = useState(1);

  const URL =
  `https://gnews.io/api/v4/search?q=${activeTag}&lang=ru&max=5&page=${page}&apikey=${API_KEY}`;

  const nextPage = () => setPage(page => page + 1);
  const prevPage = () => setPage(p => Math.max(1, p - 1));

  return (
    <div className="news-container">
      <div className="info">
        <div className="news-search-container">
          <Seacrh />
        </div>
        <div className="news-lines-container">
          <LinesOfNews URL={URL}/>
        </div>
        <div className="touchpages">
          <Page 
          page={page}
          onNext={nextPage}
          onPrev={prevPage}
          />
      </div>
      </div>
      <div className="filters-container">
        <Filters 
        tags={TAGS}
        activeTag={activeTag}
        onChangeTag={setActiveTag}
        />
      </div>
    </div>
  )
}

export default App
