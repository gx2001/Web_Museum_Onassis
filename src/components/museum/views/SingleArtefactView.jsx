import InformationView from "./InformationView.jsx"
import ImagesView from "./ImagesView.jsx";

export default function SingleArtefactView({artifact, onClose , language})  {

    return (
        <div className="single-artifact-view">
            <div className="artifact-info-modal">
                <button className="artifact-close-btn" onClick={onClose}>&times;</button>
                
                <InformationView
                    artifact={artifact}
                    onClose={onClose}
                    language = {language}
                />

                <ImagesView
                    artifact={artifact}
                    language = {language}
                    onClose={onClose}
                />
            </div>
        </div>
    );
}