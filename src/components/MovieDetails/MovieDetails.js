import React, { Component } from 'react';
import './MovieDetails.css';

class MovieDetails extends Component {
	constructor(props) {
		super(props);
		this.state = {
			movieToDisplay: props.movieToDisplay,
			movieDetails: props.movieDetails
		};
	}

	render() {
		const { movieDetails } = this.state;
		return <div>movieDetails</div>;
	}
}

export default MovieDetails;
