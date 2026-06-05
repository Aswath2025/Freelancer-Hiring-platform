import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProjectDetails from "./components/ProjectDetails";
import ProposalForm from "./components/ProposalForm";
import ProjectListing from "./components/ProjectListing";
import CreateProject from "./components/CreateProject";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
    return (
        <Router>
            <div className="app-wrapper">
                <Header />
                <div className="container mt-4 content">
                    <Routes>
                        <Route path="/" element={<ProposalForm projectId={1} />} />
                        <Route path="/listing" element={<ProjectListing />} />
                        <Route path="/details/:id" element={<ProjectDetails />} />
                        <Route path="/create" element={<CreateProject />} />
                    </Routes>
                </div>
                <Footer />
            </div>
        </Router>
    );
};

export default App;
