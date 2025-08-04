import { useOutletContext } from 'react-router-dom';
import HomePageView from '../museum/views/HomePageView.jsx';

export default function HomePage() {
  const { language } = 'en'
  return (
    <>
      <div>
        <HomePageView language={language} />
      </div>
    </>
  );
}