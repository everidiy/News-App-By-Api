import '../styles/pages.css'

export default function Page({ page, onNext, onPrev }) {

    return (
        <div className="pages">
            <span>Страница {page}</span>
            <div className='btns'>
                <button className="nextPage" onClick={onNext} disabled={page === 1}>←</button>
                <button className="nextPage" onClick={onPrev}>→</button>
            </div>
        </div>
    )
}