import React, { useState } from "react";
import Modal from "./Modal";

const Card = ({ book = [] }) => {
    const [show, setShow] = useState(false);
    const [bookItem, setItem] = useState(null);

    const openBook = (item) => {
        setItem(item);
        setShow(true);
    };

    return (
        <>
            {book.map((item) => {
                const thumbnail = item.volumeInfo?.imageLinks?.thumbnail
                    || item.volumeInfo?.imageLinks?.smallThumbnail;
                if (!thumbnail) return null;

                const amount = item.saleInfo?.listPrice?.amount;
                const currency = item.saleInfo?.listPrice?.currencyCode;

                return (
                    <div
                        className="card"
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => openBook(item)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                openBook(item);
                            }
                        }}
                    >
                        <img src={thumbnail} alt={`Cover of ${item.volumeInfo.title || "book"}`} />
                        <div className="bottom">
                            <h3 className="title">{item.volumeInfo.title}</h3>
                            {amount !== undefined && (
                                <p className="amount">{currency || ""} {amount}</p>
                            )}
                        </div>
                    </div>
                );
            })}
            <Modal show={show} item={bookItem} onClose={() => setShow(false)} />
        </>
    );
};
export default Card;