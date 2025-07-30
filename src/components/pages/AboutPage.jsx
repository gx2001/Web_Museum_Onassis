import AboutView from '../museum/views/AboutView.jsx';
import { useOutletContext } from 'react-router-dom';


export default function About() {

    const { language } = useOutletContext();

    return (
        <AboutView  
        language = {language}
        />
    );
}