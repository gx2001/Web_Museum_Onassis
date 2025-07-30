import './styles/info-artefact.css';
import DOMPurify from 'dompurify';
import { marked } from 'marked';

export default function InformationView({artifact}){

    if (!artifact) return null;

    function handleTagsTitleColor(tagsTitle) {
        let color = "#1660a9";
        if (tagsTitle === 'ARTWORKS') {
            color = "#1E90FF";
        }
        if (tagsTitle === 'HISTORICAL BOOKS AND ARCHIVES') {
            color = '#000000';
        }
        if (tagsTitle === 'ARCHITECTURAL ELEMENTS') {
            color = "#20B2AA";
        }
        return color;
    }

    return (
        <div className="artifact-info-box">
            <h1>{artifact.title}</h1>
            <p>{artifact.subtitle}</p>
            <p>{artifact.creator}</p>
            <p>{artifact.mapRoom}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "8px 0" }}>
                <span
                    style={{
                        display: "inline-block",
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        background: handleTagsTitleColor(artifact.tagsTitle),
                        border: "1px solid #ccc"
                    }}
                ></span>
                <span style={{ fontWeight: 600 }}>{artifact.tagsTitle}</span>
            </div>
            <div
                className="artifact-description-scroll"
                dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(marked.parse(artifact.description || ''))
                }}
            />
        </div>
    )
}