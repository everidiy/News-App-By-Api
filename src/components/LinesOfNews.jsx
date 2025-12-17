import { useEffect, useState } from "react"

import News from "./News";
import Refresh from "../components/Refresh"

import "../styles/LinesOfNews.css"

export default function LinesOfNews({ URL }) {
    const [lines, setLines] = useState([]);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadNews = async () => {
        try {
        setLoading(true);
        setError(null);

        const response = await fetch(URL)

        if (!response.ok) {
            throw new Error("Ошибка при запросе новостей!")
        }

        const data = await response.json();

        const formatted = data.articles.map(article => ({
            id: article.url,
            img: article.image,
            text: article.title,
            link: article.url
        }));

        setLines(formatted);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false)
        }
    };

    useEffect(() => {
        loadNews();
    }, [URL]);
    
    return (
        <div className="news-lines">
            <Refresh className="refresh" onRefresh={loadNews} />

            {loading ? (
            <p>Загрузка...</p>
            ) : error ? (
            <p>{error}</p>
            ) : lines.length === 0 ? (
            <p>Новостей нет</p>
            ) : (
                <div className="lines">
                    <News lines={lines} />
                </div>
            )}
        </div>
    )
}