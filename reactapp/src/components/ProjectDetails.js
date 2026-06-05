import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../utils/constants";
import { useParams } from "react-router-dom";
import "./ProjectDetails.css";
const ProjectDetails = ({ projectId }) => {
    const { id } = useParams();
    if (id)
        projectId = id;
    const [project, setProject] = useState(null);
    const [error, setError] = useState(null);
    const [showProposalForm, setShowProposalForm] = useState(false);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        if (!projectId) return;

        const fetchProject = async () => {
            setLoading(true);
            try {
                const res = await fetch(`${API_BASE_URL}/projects/${projectId}`);
                if (!res.ok) {
                    throw new Error(`Project not found with ID: ${projectId}`);
                }
                const data = await res.json();
                setProject(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [projectId]);

    return (
        <div className="project-details">
            {loading && <div data-testid="loading-details">Loading...</div>}

            {error && (
                <div data-testid="project-details-error" style={{ color: "red" }}>
                    Error: {error}
                </div>
            )}

            {project && (
                <>
                    <h1>{project.title}</h1>
                    <p>{project.description}</p>
                    <p>
                        Budget: {project.minBudget} - {project.maxBudget}
                    </p>
                    <p>Deadline: {project.deadline}</p>
                    <p className="skills">Skills required: {project.skills.join(", ")}</p>
                    <p>Client ID: {project.clientId}</p>

                    {!showProposalForm ? (
                        <button onClick={() => setShowProposalForm(true)}>
                            Submit Proposal
                        </button>
                    ) : (
                        <>
                            <div>
                                <label htmlFor="bid-amount">Bid amount</label>
                                <input id="bid-amount" aria-label="Bid amount" type="number" />
                            </div>
                            <button onClick={() => setShowProposalForm(false)}>
                                Cancel Proposal
                            </button>
                        </>
                    )}
                </>
            )}
        </div>
    );
};

export default ProjectDetails;
