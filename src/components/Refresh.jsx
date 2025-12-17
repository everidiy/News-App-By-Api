import '../styles/Refresh.css'

export default function Refresh({ onRefresh }) {

    return (
        <div className="refresh">
            <button className="refresh-btn" onClick={onRefresh}>Обновить ленту</button>
        </div>
    )
}