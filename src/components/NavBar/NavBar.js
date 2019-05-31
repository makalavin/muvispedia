import React from 'react';
import './NavBar.css';

import Navbar from 'react-bootstrap/Navbar';
//import Nav from 'react-bootstrap/Nav';
//import NavDropdown from 'react-bootstrap/NavDropdown';

const NavBar = () => {
	return (
		<Navbar variant='dark' bg='dark' expand='lg' fixed='top' className='navbar'>
			<Navbar.Brand href='#home'>muvispedia</Navbar.Brand>
		</Navbar>
	);
};

export default NavBar;