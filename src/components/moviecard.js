import React from 'react';

const MovieCard = ({ movie }) => {
    return (
        <div className="col-md-4 mb-4 fade-in">
        <div className="card h-100 shadow-sm movie-card">
            <img 
            src={movie.posterURL}
            className="card-img-top"
            alt={movie.title}
            style={{ height: '400px', objectFit: 'cover' }}
            />
            <div className="card-body d-flex flex-column">
            <h5 className="card-title">{movie.title}</h5>
            <p className="card-text flex-grow-1">{movie.description}</p>
            <div className="mt-auto">
                <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                    <button type="button" className="btn btn-sm btn-outline-secondary">
                    View
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-secondary">
                    Edit
                    </button>
                </div>
                <small className="text-muted">
                    <span className="badge bg-primary">
                    {movie.rating} ★
                    </span>
                </small>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
};

export default MovieCard;