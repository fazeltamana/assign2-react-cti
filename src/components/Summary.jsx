export default function Summary({ totalMovies, watchedCount, unwatchedCount,filteredMovies, warning}) {
    if(watchedCount === totalMovies && totalMovies > 0 && warning) {
        return ( 
          <div className="warning">
            ⚠️ High Screen time ! Total watched count is above <b>10 hours.</b>.
          </div>
        );
    }
    return (
      <div className="summaryWrap">
        <div className="summary">
          <SummaryCard label="Total Movies" value={totalMovies} />
          <SummaryCard label="Watched Movies" value={watchedCount} />
          <SummaryCard label="Unwatched Movies" value={unwatchedCount} />
        </div>
  
        <div className="filteredMovies">
          <h3 className="miniTitle">Filtered Movies based on Genre</h3>
          <div className="chips">
            {Object.keys(filteredMovies).map((genre) => (
              <span className="chip" key={genre}>
                {genre}: {filteredMovies[genre].length}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  function SummaryCard({ label, value }) {
    return (
      <div className="summaryCard">
        <div className="summaryLabel">{label}</div>
        <div className="summaryValue">{value}</div>
      </div>
    );
  }
  