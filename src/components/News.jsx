export default function News({ lines }) {

    return (
        <>
        {lines.map(line => (
            <div key={line.id} className="line-container">
                <div className="img-line">
                {line.img ? (
                    <img src={line.img} alt={line.text} />
                ) : (
                    <p>...</p>
                 )}
                </div>
                <div className="text-line">
                <p>{line.text}</p>
                </div>
                <div className="more-info-line">
                {line.link && (
                    <a href={line.link} target="_blank" rel="noreferrer">
                    <button className="more-info">Больше</button>
                    </a>
                )}
                </div>
            </div>
        ))}
        </>
    )
}