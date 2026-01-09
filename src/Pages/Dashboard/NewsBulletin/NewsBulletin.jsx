import React from 'react';
import styles from './NewsBulletin.module.scss';
import newsIcon from "../../../assets/images/news-icon.png";

const newsData = [
    {
        id: 1,
        title: "Indian student tops harward!",
        content: "Indian student tops harward university and makes history. Its the first time for an Indian student to do this.",
    },
    {
        id: 2,
        title: "Russia student tops harward!",
        content: "Russia student tops harward university and makes history. Its the first time for an Russia student to do this.",
    },
    {
        id: 3,
        title: "Canada student tops harward!",
        content: "Canadian student tops harward university and makes history. Its the first time for a Canadian student to do this.",
    }
];

export default function NewsBulletin() {
    return (
        <div className={`card border-0 shadow-sm ${styles.newsCard}`}>
            <div className="card-body">
                <h6 className={`mb-4 ${styles.cardTitle}`}>News Bulletin</h6>

                <div id="newsCarousel" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        {newsData.map((news, index) => (
                            <div
                                key={news.id}
                                className={`carousel-item ${index === 0 ? 'active' : ''}`}
                            >
                                <div className="d-flex align-items-start gap-3">
                                    <div className={styles.iconCircle}>
                                        <img src={newsIcon} alt="News" width="24" height="24" />
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-1">{news.title}</h6>
                                        <p className={`mb-0 ${styles.newsContent}`}>
                                            {news.content}
                                            <a href={news.link} className="ms-1 text-primary text-decoration-underline">
                                                Read More
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={`carousel-indicators ${styles.customIndicators}`}>
                        {newsData.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                data-bs-target="#newsCarousel"
                                data-bs-slide-to={index}
                                className={index === 0 ? 'active' : ''}
                                aria-current={index === 0 ? 'true' : 'false'}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}