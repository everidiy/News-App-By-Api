import '../styles/filters.css'

export default function Filters({ tags, activeTag, onChangeTag }) {

    return (
        <div className="filters-container">
            <h1>Фильтры</h1>
            <div className="filters">
                {tags.map(tag => (
                <button
                key={tag}
                className={tag === activeTag ? "filter active" : "filter"}
                onClick={() => onChangeTag(tag)}
                >
                    {tag}
                </button>
                ))}
            </div>
        </div>
    );
}