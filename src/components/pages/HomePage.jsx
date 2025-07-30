import { useOutletContext } from 'react-router-dom';
import HomePageView from '../museum/views/HomePageView.jsx';

export default function HomePage() {
  const { language } = useOutletContext();
  return (
    <>
      <div>
        <HomePageView language={language} />
      </div>
    </>
  );
}