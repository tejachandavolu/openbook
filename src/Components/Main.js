import React, { useState } from "react";
import Card from "./Card";
import axios from "axios";

const Main = () => {
    const [search, setSearch] = useState("");
    const [bookData, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchBook = async (event) => {
        event.preventDefault();
        const query = search.trim();
        if (!query) return;

        setLoading(true);
        setError("");
        try {
            const response = await axios.get("https://www.googleapis.com/books/v1/volumes", {
                params: {
                    q: query,
                    maxResults: 40,
                    key: process.env.REACT_APP_GOOGLE_BOOKS_API_KEY || undefined
                }
            });
            setData(response.data.items || []);
        } catch (googleError) {
            console.error("Google Books search failed:", googleError);
            try {
                const fallbackResponse = await axios.get("https://openlibrary.org/search.json", {
                    params: { q: query, limit: 40 }
                });

                const fallbackBooks = (fallbackResponse.data.docs || []).map((book) => ({
                    id: book.key,
                    volumeInfo: {
                        title: book.title,
                        authors: book.author_name,
                        publisher: book.publisher?.[0],
                        publishedDate: book.first_publish_year?.toString(),
                        description: book.first_sentence?.[0],
                        previewLink: book.key ? `https://openlibrary.org${book.key}` : undefined,
                        imageLinks: book.cover_i
                            ? { thumbnail: `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` }
                            : undefined
                    },
                    saleInfo: {}
                }));

                if (fallbackBooks.length) {
                    setData(fallbackBooks);
                } else {
                    setData([]);
                    setError("No books found. Try a different search.");
                }
            } catch (fallbackError) {
                console.error("Open Library search failed:", fallbackError);
                setData([]);
                const googleStatus = googleError.response?.status;
                setError(
                    googleStatus === 429 || googleStatus === 403
                        ? "Google Books API quota exceeded or access denied. Check the API key and quota settings."
                        : "Unable to find books. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="header">
                <div className="row1">
                    <h1>A room without books is like<br /> a body without a soul.</h1>
                </div>
                <div className="row2">
                    <h2>Find Your Book</h2>
                    <form className="search" onSubmit={searchBook}>
                        <input
                            type="search"
                            aria-label="Book name"
                            placeholder="Enter Your Book Name"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        <button type="submit" aria-label="Search" disabled={loading || !search.trim()}>
                            <i className="fas fa-search" aria-hidden="true"></i>
                        </button>
                    </form>
                    <img src={`${process.env.PUBLIC_URL}/images/bg2.png`} alt="Books" />
                </div>
            </div>

            <div className="container" aria-live="polite">
                {loading && <p>Searching...</p>}
                {!loading && error && <p role="alert">{error}</p>}
                {!loading && !error && <Card book={bookData} />}
            </div>
        </>
    );
};
export default Main;