import React, { Component } from 'react';
import './MovieDetails.css';

class MovieDetails extends Component {
	constructor(props) {
		super(props);
		this.state = { 
			movieToDisplay: props.movieToDisplay
		};
	}

	render() {
		return (
			<div>
				somos el detalle
			</div>
		);
	}
}

export default MovieDetails;