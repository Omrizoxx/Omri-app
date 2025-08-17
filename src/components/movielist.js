import React from 'react';
import MovieCard from './moviecard';

const MovieList = ({ movies }) => {
    if (movies.length === 0) {
        return (
            <div className="text-center py-5 no-movies fade-in">
                <h3>No movies found</h3>
                <p className="text-muted">Try adjusting your filters or add some movies!</p>
            </div>
        );
    }

    return (
        <div className="row">
            {movies.map((movie, index) => (
                <MovieCard key={index} movie={movie} />
            ))}
        </div>
    );
};

export default MovieList;
