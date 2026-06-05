import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
const Header = () => {
    return (
        <header>
            <nav>
                <Link to="/">
                    Proposal Form
                </Link>
                <Link to="/listing">
                    Project Listing
                </Link>
                <Link to="/details/1">
                    Project Details
                </Link>
                <Link to="/create">
                    Create Project
                </Link>
            </nav>
        </header>
    );
};

export default Header;
