import { useState } from "react";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
const GENRES = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance"];

export default function MovieForm({ onAddMovie }) {
    const [title, setTitle] = useState("");
    const [watchedStatus, setWatchedStatus] = useState("");
    const [genre, setGenre] = useState("Action");
    const [error, setError] = useState("");
    function submit(){
        setError("");
        const cleanTitle= title.trim();
        const cleanWatchedStatus= watchedStatus.trim();
        if(!cleanTitle) return setError("Title is required.");
        if(!cleanWatchedStatus) return setError("Watched Status is required.");
        onAddMovie({title: cleanTitle, watchedStatus: cleanWatchedStatus, genre});
        setGenre("Action");
        setWatchedStatus("");
        setTitle("");
    }
    return (
        <div>
          <div className="row">
            <TextInput label="Title" value={title} onChange={setTitle} placeholder="e.g., Titanic" />
            <TextInput label="Watched Status" value={watchedStatus} onChange={setWatchedStatus} placeholder="e.g., Watched" />
            <SelectInput label="Genre" value={genre} onChange={setGenre} options={GENRES} />
          </div>
    
          {error ? <p className="error">{error}</p> : null}
    
          <button className="btn sm primary" onClick={submit}>
            Add
          </button>
        </div>
      );
}