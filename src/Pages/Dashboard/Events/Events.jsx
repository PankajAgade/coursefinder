import styles from './Events.module.scss';
import eventSampleImg from "../../../assets/images/eventSample.png";
import bankImg from "../../../assets/images/bank.png";
import userImg from "../../../assets/images/user.png";
import CollapseIcon from './CollapseIcon';

export default function Events() {
    return (
        <div className={styles.eventsContainer}>
            <div className={styles.headerSection}>
                <div className={styles.headerText}>Upcoming Events</div>

                <div className={styles.controls}>
                    <div
                        data-bs-target="#eventCarousel"
                        data-bs-slide="prev"
                    >
                        <CollapseIcon />
                    </div>
                    <div
                        data-bs-target="#eventCarousel"
                        data-bs-slide="next"
                        className={styles.rotateIcon}
                    >
                        <CollapseIcon />
                    </div>
                </div>
            </div>

            <div id="eventCarousel" className="carousel slide" data-bs-ride="false" data-bs-touch="true">
                <div className="carousel-inner">
                    {
                        eventsData.map((event, index) => (
                            <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                                <div className={styles.eventCard}>
                                    <img src={event.img} alt="Event" />
                                    <div className={styles.placeDateSection}>
                                        <div className={styles.titleDate}>
                                            <p>{event.title}</p>
                                            <p>{event.date}</p>
                                        </div>
                                        <div className={styles.time}>
                                            <p>{event.time.number}</p>
                                            <p>{event.time.period}</p>
                                        </div>
                                    </div>

                                    <div className={styles.iconAndText}>
                                        <img src={bankImg} alt="bank" />
                                        <p>{event.place}</p>
                                    </div>
                                    <div className={styles.iconAndText}>
                                        <img src={userImg} alt="user" />
                                        <p>{event.by}</p>
                                    </div>

                                    <button className={styles.registerButton}>Register Now</button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

const eventsData = [
    {
        img: eventSampleImg,
        title: "Event Name Goes here",
        date: "7 Jan 2023",
        time: {
            number: "4:30",
            period: "PM"
        },
        place: "University of New York",
        by: "Kishori Gupta"
    },
    {
        img: eventSampleImg,
        title: "Event Name Goes here 2",
        date: "0 Jan 2025",
        time: {
            number: "10:30",
            period: "AM"
        },
        place: "University of India",
        by: "John Cena"
    }
];