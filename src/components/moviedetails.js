import React from 'react';
import { useParams, Link } from 'react-router-dom';

const getYouTubeEmbedSrc = (url) => {
	if (!url) return '';
	try {
		const u = new URL(url);
		// If it's already an embed URL
		if (u.hostname.includes('youtube') && u.pathname.includes('/embed/')) {
			return url;
		}
		// Watch URL -> extract v
		const v = u.searchParams.get('v');
		if (v) return `https://www.youtube.com/embed/${v}`;
		// youtu.be short link
		if (u.hostname === 'youtu.be') {
			return `https://www.youtube.com/embed${u.pathname}`;
		}
		return url;
	} catch (e) {
		return url;
	}
};

const MovieDetails = ({ movies }) => {
	const { id } = useParams();
	const movie = movies.find((m) => String(m.id) === String(id));

	if (!movie) {
		return (
			<div className="container py-5 text-center">
				<h2 className="text-danger mb-3">Movie not found</h2>
				<Link to="/" className="btn btn-secondary">Back to Home</Link>
			</div>
		);
	}

	const embedSrc = getYouTubeEmbedSrc(movie.trailerURL);

	return (
		<div className="container py-4">
			<div className="row justify-content-center">
				<div className="col-lg-10">
					<div className="mb-4 d-flex align-items-center justify-content-between">
						<h2 className="text-primary mb-0">{movie.title}</h2>
						<Link to="/" className="btn btn-secondary">⬅ Back to Home</Link>
					</div>

					<div className="row g-4">
						<div className="col-md-5">
							<img src={movie.posterURL} alt={movie.title} className="img-fluid rounded shadow" />
						</div>
						<div className="col-md-7">
							<div className="p-3 add-movie-section">
								<h5 className="mb-3">Description</h5>
								<p className="mb-3">{movie.description}</p>
								<div>
									<span className="badge bg-primary">{movie.rating} ★</span>
								</div>
							</div>
						</div>
					</div>

					<div className="mt-4">
						<h5 className="mb-3">Trailer</h5>
						<div className="ratio ratio-16x9">
							{embedSrc ? (
								<iframe
									src={embedSrc}
									title={`${movie.title} Trailer`}
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									allowFullScreen
								/>
							) : (
								<div className="no-movies">No trailer available</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MovieDetails;
