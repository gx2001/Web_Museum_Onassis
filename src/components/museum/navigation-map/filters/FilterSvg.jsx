import "../styles/filter-view.css";

export default function FilterSvg({ 
    uniqueTagTitles, 
    selectedTag, 
    setSelectedTag,
    showFilters,
    onToggle,
    isVisible = true,
    language
}) {
    if (!Array.isArray(uniqueTagTitles) || uniqueTagTitles.length === 0) return null;

    function handleTagsTitleColor(uniqueTagTitles) {
        let color = "#1660a9";
        if (uniqueTagTitles === 'ARTWORKS' || uniqueTagTitles === 'EΡΓΑ ΤΕΧΝΗΣ') {
            color = "#1E90FF";
        }
        if (uniqueTagTitles === 'HISTORICAL BOOKS AND ARCHIVES' || uniqueTagTitles === 'ΙΣΤΟΡΙΚΑ ΒΙΒΛΙΑ ΚΑΙ ΑΡΧΕΙΑ') {
            color = '#000000';
        }
        if (uniqueTagTitles === 'ARCHITECTURAL ELEMENTS' || uniqueTagTitles === 'ΑΡΧΙΤΕΚΤΟΝΙΚΑ ΣΤΟΙΧΕΙΑ') {
            color = "#20B2AA";
        }
        return color;
    }

    function handleReset() {
        setSelectedTag(null);
    }

    return (
        <>
        <button
            onClick={onToggle}
            className="filter-toggle-button"
            style={{ display: isVisible ? 'block' : 'none' }}
        >
            {showFilters ? "⟩" : "FILTERS"}
        </button>


        {showFilters && (
            <div className={`filter-panel ${showFilters ? 'open' : 'closed'}`}>
                {uniqueTagTitles.map((title) => (
                    <button
                        key={title}
                        onClick={() => setSelectedTag(selectedTag === title ? null : title)}
                        className="filter-tag-button"
                    >
                        <span
                            className="filter-color-circle"
                            style={{
                                background: handleTagsTitleColor(title), 
                            }}
                        ></span>
                        {title}
                    </button>
                ))}

                <button
                    onClick={handleReset}
                    className="filter-reset-button"
                    style ={{ color: '#da7a20', backgroundColor: '#2C2C2C' }}
                >
                {language === 'gr'
                    ? 'ΕΠΑΝΑΦΟΡΑ ΦΙΛΤΡΟΥ'
                    : 'RESET TAG FILTER'}
                </button>
            </div>

        )}

        </>
    );
}