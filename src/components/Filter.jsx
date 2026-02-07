export default function Filter({ filter, onChange }) {
    if(filter===null) return <div className="empty">No movies found. Add one!</div>
    return(
        <div className="field">
            <label className="label">Filter by Watched Status</label>
            <select value={filter} onChange={(e) => onChange(e.target.value)} className="input">
                <option value="All">All</option>
                <option value="Watched">Watched</option>
                <option value="Unwatched">Unwatched</option>
            </select>
        </div>
    )
}