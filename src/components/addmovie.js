import React, { useState } from 'react';

const AddMovie = ({ onAddMovie }) => {
    const [newMovie, setNewMovie] = useState({
        title: '',
        description: '',
        posterURL: '',
        rating: '',
        trailerURL: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewMovie(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newMovie.title && newMovie.description && newMovie.posterURL && newMovie.rating) {
            onAddMovie({
                id: Date.now(),
                ...newMovie,
                rating: parseFloat(newMovie.rating)
            });
            setNewMovie({
                title: '',
                description: '',
                posterURL: '',
                rating: '',
                trailerURL: ''
            });
        }
    };

    return (
        <div className="mb-4 p-3 rounded add-movie-section slide-up">
            <h4>Add New Movie</h4>
            <form onSubmit={handleSubmit}>
                <div className="row g-3">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={newMovie.title}
                            onChange={handleChange}
                            placeholder="Movie Title"
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            type="url"
                            className="form-control"
                            name="posterURL"
                            value={newMovie.posterURL}
                            onChange={handleChange}
                            placeholder="Poster URL"
                            required
                        />
                    </div>
                    <div className="col-12">
                        <textarea
                            className="form-control"
                            name="description"
                            value={newMovie.description}
                            onChange={handleChange}
                            placeholder="Movie Description"
                            rows="3"
                            required
                        />
                    </div>
                    <div className="col-md-4">
                        <input
                            type="number"
                            className="form-control"
                            name="rating"
                            min="0"
                            max="10"
                            step="0.1"
                            value={newMovie.rating}
                            onChange={handleChange}
                            placeholder="Rating (0-10)"
                            required
                        />
                    </div>
                    <div className="col-md-8">
                        <input
                            type="url"
                            className="form-control"
                            name="trailerURL"
                            value={newMovie.trailerURL}
                            onChange={handleChange}
                            placeholder="Trailer URL (YouTube)"
                        />
                    </div>
                    <div className="col-12">
                        <button type="submit" className="btn btn-success">
                            Add Movie
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddMovie;
