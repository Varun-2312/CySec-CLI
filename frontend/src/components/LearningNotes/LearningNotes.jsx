import { useEffect,useState } from "react";

function LearningNotes({height}) {

    const [notes,setNotes] = useState("");
    const [saved,setSaved] = useState(false);

    useEffect(() => {
        const savedNotes = sessionStorage.getItem("learning_notes");

        if (savedNotes){
            setNotes(savedNotes);
        }
    }, []);

    useEffect(() => {
        sessionStorage.setItem(
            "learning_notes",
            notes
        );

        setSaved(true);

        const timer = setTimeout(() => {
            setSaved(false);
        }, 1200);

        return () => clearTimeout(timer);
    }, [notes]);

    return (
        <section className="learning-notes" style={{height}}>

            <div className="notes-header">
                Learning Notes

                {saved && (
                    <span className="saved-indicator">
                        Saved ✓
                    </span>
                )}
            </div>

            <textarea
                className="notes-area"
                placeholder="Jot down your notes here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
            />

        </section>
    );
}

export default LearningNotes;
