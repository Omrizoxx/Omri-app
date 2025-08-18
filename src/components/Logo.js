import React from 'react';

const Logo = () => (
	<div className="text-center mb-4 fade-in">
		<div className="logo-container mb-3">
			<div className="logo-icon">
				<svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M18 4L20 8H17L15 4H13L15 8H12L10 4H8L10 8H7L5 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V4H18Z" fill="url(#gradient)"/>
					<path d="M7 15V9H9V15H7Z" fill="url(#gradient)"/>
					<path d="M11 15V9H13V15H11Z" fill="url(#gradient)"/>
					<path d="M15 15V9H17V15H15Z" fill="url(#gradient)"/>
					<defs>
						<linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
							<stop offset="0%" style={{stopColor: '#00d4ff', stopOpacity: 1}} />
							<stop offset="100%" style={{stopColor: '#667eea', stopOpacity: 1}} />
						</linearGradient>
					</defs>
				</svg>
			</div>
		</div>
		<h1 className="text-primary mb-2">OMRI MOVIES</h1>
		<p className="text-secondary subtitle">Your Ultimate Movie Collection</p>
	</div>
);

export default Logo;
