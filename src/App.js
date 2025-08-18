import React, { useMemo, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import MovieList from './components/movielist';
import Filter from './components/filter';
import AddMovie from './components/addmovie';
import Footer from './components/footer';
import MovieDetails from './components/moviedetails';
import Logo from './components/Logo';
import initialMoviesData from './data/movies';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main.css';


const App = () => {
	const initialMovies = useMemo(() => initialMoviesData, []);

	const [movies, setMovies] = useState(initialMovies);
	const [filteredMovies, setFilteredMovies] = useState(initialMovies);

	const handleAddMovie = (newMovie) => {
		const movieWithId = newMovie.id ? newMovie : { ...newMovie, id: Date.now() };
		const updatedMovies = [...movies, movieWithId];
		setMovies(updatedMovies);
		setFilteredMovies(updatedMovies);
	};

	const handleFilter = ({ title, rate }) => {
		const filtered = movies.filter(movie => {
			const matchesTitle = movie.title.toLowerCase().includes(title.toLowerCase());
			const matchesRate = rate ? movie.rating >= rate : true;
			return matchesTitle && matchesRate;
		});
		setFilteredMovies(filtered);
	};

	return (
		<div className="app container-fluid py-4">
			<div className="row justify-content-center">
				<div className="col-lg-10">
					<Logo />

					<Routes>
						<Route path="/" element={
							<>
								<Filter onFilter={handleFilter} />
								<MovieList movies={filteredMovies} />
								<AddMovie onAddMovie={handleAddMovie} />
							</>
						} />
						<Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
					</Routes>
				</div>
			</div>
			<Footer />
		</div>
	);
};

export default App;