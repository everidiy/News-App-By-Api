import "../styles/search.css"

export default function Seacrh() {

    return (
        <div className="search-component">
            <div className="container-search">
                <input className="search-input" type="text" placeholder="Найти новость..."/>
                <button className="search-btn">
                    <img src="/search-btn.png" alt="search" />
                </button>
            </div>
        </div>
    )
}