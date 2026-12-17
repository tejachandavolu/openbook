import React, { useEffect } from "react";

const Modal = ({ show, item, onClose }) => {
    useEffect(() => {
        if (!show) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [show, onClose]);

    if (!show || !item) return null;

    const volume = item.volumeInfo || {};
    const thumbnail = volume.imageLinks?.thumbnail || volume.imageLinks?.smallThumbnail;
    const authors = volume.authors?.join(", ") || "Unknown author";

    return (
        <div className="overlay" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <div className="overlay-inner" role="dialog" aria-modal="true" aria-label={volume.title || "Book details"}>
                <button className="close" type="button" onClick={onClose} aria-label="Close">
                    <i className="fas fa-times" aria-hidden="true"></i>
                </button>
                <div className="inner-box">
                    {thumbnail && <img src={thumbnail} alt={`Cover of ${volume.title || "book"}`} />}
                    <div className="info">
                        <h1>{volume.title}</h1>
                        <h3>{authors}</h3>
                        <h4>{volume.publisher || "Unknown publisher"} <span>{volume.publishedDate || ""}</span></h4>
                        <br />
                        {volume.previewLink && (
                            <a href={volume.previewLink} target="_blank" rel="noopener noreferrer">
                                <button type="button">More</button>
                            </a>
                        )}
                    </div>
                </div>
                {volume.description && <h4 className="description">{volume.description}</h4>}
            </div>
        </div>
    );
};
export default Modal;