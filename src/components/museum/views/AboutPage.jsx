import HomePageImage from '../../../assets/images/initial_background.png';
import espa from "../../../assets/svg/ESPA.svg";

export default function AboutPage() {

    return (
        <div className="homepage-background">
            <img
                src={HomePageImage}
                alt="Home Background"
                className="homepage-bg-img"
            />
            <div className="homepage-overlay gap-4">
                <h1 className="homepage-title">Εφαρμογή Εικονικής Περιήγησης </h1>
                <p className="homepage-desc">
                    Η Ωνάσειος Βιβλιοθήκη καθίσταται ακόμα πιο ελκυστική και προσβάσιμη στο φυσικό επισκέπτη
                    προσφέροντας μια επαυξημένη εμπειρία.
                    Πλοηγηθείτε ελεύθερα στους εσωτερικούς χώρους με τη βοήθεια ενός εύχρηστου χάρτη και
                    απολαύστε μια ολοκληρωμένη εικονική ξενάγηση.
                    Επιλέξτε τα αριθμημένα σημεία (hotspots) που σας ενδιαφέρουν για να μάθετε περισσότερες
                    πληροφορίες και εξερευνήστε το διαθέσιμο οπτικοακουστικό υλικό.

                    Η εφαρμογή είναι διαθέσιμη σε ελληνικά και αγγλικά, μέσω της επιλογής EL ή EN.
                </p>
                <img src={espa} alt="" className={'w-100'}/>
            </div>
        </div>

    );
}