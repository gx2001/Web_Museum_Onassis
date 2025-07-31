import './styles/info-artefact.css';
import DOMPurify from 'dompurify';
import {marked} from 'marked';

export default function InformationView({artifact}) {

    function handleTagsTitleColor(tag) {
        switch (tag.id) {
            case 1:
                return "rgb(55,119,189)"
            case 41:
                return "#000000"
            case 43:
                return "#20B2AA"
            default:
                return "#1660a9"
        }
    }

    return artifact && (
        <div className="artifact-info-box">
            <h1>{artifact.title}</h1>
            <p>{artifact.subtitle}</p>
            <p>{artifact.creator}</p>
            <p>{artifact.mapRoom}</p>
            <div style={{display: "flex", alignItems: "center", gap: "8px", margin: "8px 0"}}>
                <span
                    style={{
                        display: "inline-block",
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        background: handleTagsTitleColor(artifact.tags[0]),
                        border: "1px solid #ccc"
                    }}
                ></span>
                <span style={{fontWeight: 600}}>{artifact.tagsTitle}</span>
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