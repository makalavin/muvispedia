import React, { Component } from 'react';
import './SearchBar.css';
import Form from 'react-bootstrap/Form';
import FormControl from 'react-bootstrap/FormControl';
import Button from 'react-bootstrap/Button';

class SearchBar extends Component {
	constructor(props) {
		super(props);
		this.handleInputChange = this.handleInputChange.bind(this);
		this.handleClick = this.handleClick.bind(this);
		this.state = { searchTerm: '' };
	}

	render() {
		return (
			<div className='searchBar'>
				<Form>
					<FormControl
						type='text'
						placeholder='Título de la película'
						className='mr-sm-2'
						onChange={event => this.handleInputChange(event.target.value)}
						value={this.state.searchTerm}
					/>
					<Button variant='outline-success' onClick={searchTerm => this.handleClick()}>
						Buscar
					</Button>
				</Form>
			</div>
		);
	}

	handleInputChange(searchTerm) {
		this.setState({
			searchTerm
		});
	}

	handleClick() {
		console.log('Buscando...', this.state.searchTerm);
		this.props.onSearchTermChange(this.state.searchTerm);
	}
}

export default SearchBar;
