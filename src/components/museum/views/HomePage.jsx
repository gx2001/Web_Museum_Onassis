import HomePageImage from '../../../assets/images/initial_background.png';
import '../views/styles/home-page-view.css';
import espa from '../../../assets/svg/ESPA.svg'

export default function HomePage() {
    return (
        <div className="homepage-background">
            <img
                src={HomePageImage}
                alt="Home Background"
                className="homepage-bg-img"
            />
            <div className="homepage-overlay gap-4">
                <h1 className="homepage-title">Ψηφιακός Ξεναγός της Ωνασείου Βιβλιοθήκης </h1>
                <p className="homepage-desc">
                    Περιηγηθείτε στον χώρο της βιβλιοθήκης και ανακαλύψτε εκθέματα και σπάνια τεκμήρια μέσα από τις
                    διαθέσιμες ενότητες. Η εφαρμογή του Επαυξημένου Ξεναγού (Augmented Reality, AR) έχει σχεδιαστεί για
                    να εμπλουτίσει την εμπειρία σας στον φυσικό χώρο της Ωνασείου Βιβλιοθήκης, προσφέροντας πολυμεσικό
                    περιεχόμενο μέσα από την τεχνολογία της επαυξημένης πραγματικότητας.
                </p>
                <img src={espa} alt="" className={'w-100'}/>
            </div>
        </div>
    );
}