import "../styles/filter-view.css";
//import "../styles/filter-view.css";

export default function Exhibitions({
    exhibitions, 
    selectedExhibition, 
    setSelectedExhibition, 
    language,
    showFilters,
    onToggle,
    isVisible = true
    }
) 
    
    {

    if (!Array.isArray(exhibitions) || exhibitions.length === 0) return null;

    function handleReset() {
        setSelectedExhibition(null);
    }

    return (
        <>
            <button
                onClick={onToggle}
                className="filter-toggle-button"
                style={{ top: '20px', display: isVisible ? 'block' : 'none' }}
            >
                {showFilters ? "⟩" : "EXHIBITIONS"}
            </button>
            {showFilters && (
                <div className={`filter-panel ${showFilters ? 'open' : 'closed'}`} style={{ top: '40px' }}>
                    
                    {exhibitions.map((exhibition) => (
                        <button
                            key={exhibition.id}
                            onClick={() => setSelectedExhibition(
                                selectedExhibition === exhibition.id ? null : exhibition.id
                            )}
                            className="filter-tag-button"
                            style={{
                                backgroundColor: selectedExhibition === exhibition.id ? '#da7a20' : '#2C2C2C',
                                color: selectedExhibition === exhibition.id ? '#000' : '#fff'
                            }}
                        >
                            <span style={{ fontSize: '15px', display: 'block' }}>
                                {exhibition.attributes?.title?.[language] || 'Unknown Exhibition'}
                            </span>
                        </button>
                    ))}

                    <button
                        onClick={handleReset}
                        className="filter-reset-button"
                        style ={{color: '#da7a20', backgroundColor: '#2C2C2C'}}
                    >
                        {language === 'gr' ?
                            'ΕΠΑΝΑΦΟΡΑ ΦΙΛΤΡΟΥ' :
                            'RESET EXHIBITION FILTER'}
                    </button>
                </div>                
            
            )}
        </>
    );
}