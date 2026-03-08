import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchData } from '../data/searchData';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (query) {
            const lowerQuery = query.toLowerCase();
            const filtered = searchData.filter(item =>
                item.title.toLowerCase().includes(lowerQuery)
            );
            setResults(filtered);
        } else {
            setResults([]);
        }
    }, [query]);

    return (
        <div className="search-results-page" style={{ padding: '80px 0', minHeight: '60vh' }}>
            <div className="container">
                <h1 style={{ marginBottom: '30px', color: '#2c3e50' }}>Search Results for "{query}"</h1>

                {results.length > 0 ? (
                    <div className="results-list">
                        {results.map((result, index) => (
                            <div key={index} style={{
                                padding: '20px',
                                borderBottom: '1px solid #eee',
                                marginBottom: '10px'
                            }}>
                                <h3 style={{ margin: '0 0 10px 0' }}>
                                    <Link to={result.path} style={{ color: '#4169E1', textDecoration: 'none' }}>
                                        {result.title}
                                    </Link>
                                </h3>
                                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Found in: {result.path}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results" style={{
                        padding: '40px',
                        background: '#f9f9f9',
                        textAlign: 'center',
                        borderRadius: '8px'
                    }}>
                        <h3 style={{ color: '#555' }}>Result not found</h3>
                        <p>We couldn't find any pages matching your search. Please try different keywords.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchResults;
