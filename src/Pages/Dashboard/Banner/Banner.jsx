import styles from "./Banner.module.scss";
import bannerGraphicsImg from "../../../assets/images/bannerGraphics.png";

export default function Banner() {
    return (
        <div className={styles.bannerWrapper}>
            <div id="bannerCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-touch="true">
                <div className="carousel-inner mx-n2">
                    {bannerList.map((banner, index) => (
                        <div 
                            key={index} 
                            className={`carousel-item ${index === 0 ? 'active' : ''}`}
                            data-bs-interval="5000"
                        >
                            <div className={styles.bannerContainer}>
                                <div className={styles.contentSide}>
                                    <p>{banner.type}</p>
                                    <p>{banner.title}</p>
                                    <p>{banner.description}</p>
                                    <button className={styles.getStartedBtn}>Get Started</button>
                                </div>
                                <div className={styles.graphicsSide}>
                                    <img src={bannerGraphicsImg} alt="Banner Graphics" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={`carousel-indicators ${styles.customIndicators}`}>
                    {bannerList.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            data-bs-target="#bannerCarousel"
                            data-bs-slide-to={index}
                            className={index === 0 ? 'active' : ''}
                            aria-current={index === 0 ? 'true' : 'false'}
                        ></button>
                    ))}
                </div>
            </div>
        </div>
    );
}

const bannerList = [
    {
        type: "Allied Services 1",
        title: "Overseas Education Loans",
        description: "Provide end to end overseas education loan assistance to your students to help them achieve their goal",
    },
    {
        type: "Allied Services 2",
        title: "Engineer Education Loans",
        description: "Provide end to end overseas education loan assistance to your students to help them achieve their goal",
    },
    {
        type: "Allied Services 3",
        title: "Doctor Education Loans",
        description: "Provide end to end overseas education loan assistance to your students to help them achieve their goal",
    }
];