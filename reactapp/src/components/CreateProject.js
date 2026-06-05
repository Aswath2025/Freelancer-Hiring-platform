import React, { useState } from "react";
import { API_BASE_URL } from "../utils/constants";
import "./CreateProject.css";
const CreateProject = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [minBudget, setMinBudget] = useState("");
    const [maxBudget, setMaxBudget] = useState("");
    const [deadline, setDeadline] = useState("");
    const [skills, setSkills] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(false);

    const isValid = () => {
        return (
            title.trim().length > 0 &&
            description.trim().length > 0 &&
            Number(minBudget) > 0 &&
            Number(maxBudget) >= Number(minBudget) &&
            deadline && new Date(deadline).toString()!="Invalid Date" &&
            skills.trim().length > 0
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isValid()) return;

        setLoading(true);
        setErrorMsg("");
        setSuccessMsg("");

        try {
            const res = await fetch(`${API_BASE_URL}/projects`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: title.trim(),
                    description: description.trim(),
                    minBudget: Number(minBudget),
                    maxBudget: Number(maxBudget),
                    deadline,
                    skills: skills.split(",").map((s) => s.trim()),
                    clientId: 1
                })
            });

            if (res.ok) {
                setSuccessMsg("Project created successfully!");
                setTitle("");6
                setDescription("");
                setMinBudget("");
                setMaxBudget("");
                setDeadline("");
                setSkills("");
            } else {
                const data = await res.json();
                setErrorMsg(data.message || "Failed to create project");
            }
        } catch (err) {
            setErrorMsg("Error creating project");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-project">
            <h2>Create New Project</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div>
                    <label>Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div>
                    <label>Min Budget</label>
                    <input type="number" value={minBudget} onChange={(e) => setMinBudget(e.target.value)} />
                </div>
                <div>
                    <label>Max Budget</label>
                    <input type="number" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)} />
                </div>
                <div>
                    <label>Deadline</label>
                    <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
                </div>
                <div>
                    <label>Skills (comma separated)</label>
                    <input value={skills} onChange={(e) => setSkills(e.target.value)} />
                </div>
                <button type="submit" disabled={!isValid() || loading}>
                    {loading ? "Creating..." : "Create Project"}
                </button>
            </form>
            {successMsg && <div className="success">{successMsg}</div>}
            {errorMsg && <div className="error">{errorMsg}</div>}
        </div>
    );
};

export default CreateProject;
