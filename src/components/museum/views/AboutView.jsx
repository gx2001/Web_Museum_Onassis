import HomePageImage from '../../../assets/assets/images/initial_background.png';


export default function AboutView({ language }) {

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
                        <h1 className="homepage-title">Εφαρμογή Εικονικής Περιήγησης </h1>
                        <p className="homepage-desc">
                            Η Ωνάσειος Βιβλιοθήκη καθίσταται ακόμα πιο ελκυστική και προσβάσιμη στο φυσικό επισκέπτη προσφέροντας μια επαυξημένη εμπειρία.
                            Πλοηγηθείτε ελεύθερα στους εσωτερικούς χώρους με τη βοήθεια ενός εύχρηστου χάρτη και απολαύστε μια ολοκληρωμένη εικονική ξενάγηση.
                            Επιλέξτε τα αριθμημένα σημεία (hotspots) που σας ενδιαφέρουν για να μάθετε περισσότερες πληροφορίες και εξερευνήστε το διαθέσιμο οπτικοακουστικό υλικό.

                            Η εφαρμογή είναι διαθέσιμη σε ελληνικά και αγγλικά, μέσω της επιλογής EL ή EN.                            </p>
                    </>
                ) : (
                    <>
                        <h1 className="homepage-title">Virtual Tour Application</h1>
                        <p className="homepage-desc">
                            The Onassis Library becomes even more engaging and accessible to physical visitors by offering an enhanced experience.
                            Navigate freely through the interior spaces with the help of a user-friendly map and enjoy a complete virtual tour.
                            Select the numbered points (hotspots) that interest you to learn more and explore the available audiovisual material.

                            The application is available in Greek and English via the EL or EN option.   
                        </p>
                    </>
                )}
            </div>
        </div>

    );
}