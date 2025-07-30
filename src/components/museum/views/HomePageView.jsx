import HomePageImage from '../../../assets/assets/images/initial_background.png';
import '../views/styles/home-page-view.css';

export default function HomePageView({ language }) {
    return (
        <div className="homepage-background">
            <img
                src={HomePageImage}
                alt="Home Background"
                className="homepage-bg-img"
            />
            <div className="homepage-overlay">
                {language === 'gr' ? (
                    <>
                        <h1 className="homepage-title">Ψηφιακός Ξεναγός της Ωνασείου Βιβλιοθήκης </h1>
                        <p className="homepage-desc">
                            Περιηγηθείτε στον χώρο της βιβλιοθήκης και ανακαλύψτε εκθέματα και σπάνια τεκμήρια μέσα από τις διαθέσιμες ενότητες. Η εφαρμογή του Επαυξημένου Ξεναγού (Augmented Reality, AR) έχει σχεδιαστεί για να εμπλουτίσει την εμπειρία σας στον φυσικό χώρο της Ωνασείου Βιβλιοθήκης, προσφέροντας πολυμεσικό περιεχόμενο μέσα από την τεχνολογία της επαυξημένης πραγματικότητας.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="homepage-title">Digital Tour Guide of the Onassis Library</h1>
                        <p className="homepage-desc">
                            Explore the library space and discover exhibits and rare documents through the available sections. The Augmented Reality (AR) Tour Guide application is designed to enhance your experience in the physical space of the Onassis Library by offering multimedia content through augmented reality technology.
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}