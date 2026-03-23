import React, { useEffect, useState } from "react";
import classes from "./ApplicationPage.module.css";
import { useNavigate } from "react-router-dom";


import CreateWorkflowModal from "../components/CreateWorkflowModal";
import RunWorkflowModal from "../components/RunWorkflowModal";
import CreateComponentModal from "../components/CreateComponentModal";

import { getWorkflows, getApplicationById } from "../services/api";


export default function ApplicationPage({ appId }) {
    const navigate = useNavigate();

    const [runs, setRuns] = useState([]);

    const [showCreate, setShowCreate] = useState(false);
    const [showRun, setShowRun] = useState(false);
    const [showComponent, setShowComponent] = useState(false);
    const [appName, setAppName] = useState("");
    useEffect(() => {
        const fetchRuns = async () => {
            try {
                const res = await getWorkflows(appId);
                setRuns(res.data || []);
            } catch (err) {
                console.error("Failed to load workflows", err);
            }
        };

        if (appId) fetchRuns();
    }, [appId]);

    useEffect(() => {
        if (appId) {
            fetchRuns();
            fetchApp();   // 🔥 ADD THIS
        }
    }, [appId]);

    const fetchRuns = async () => {
        try {
            const res = await getWorkflows(appId);
            setRuns(res.data || []);
        } catch (err) {
            console.error("Failed to load workflows", err);
        }
    };


    const fetchApp = async () => {
        try {
            const res = await getApplicationById(appId);
            setAppName(res.data?.name || "");
        } catch (err) {
            console.error("Failed to load application");
        }
    };


    const getCurrentStep = (run) => {
        const running = run.steps.find(
            (s) => s.process.status === "RUNNING"
        );
        if (running) return running.step;

        const failed = run.steps.find(
            (s) => s.process.status === "FAILED"
        );
        if (failed) return failed.step;

        const completed = run.steps.filter(
            (s) => s.process.status === "COMPLETED"
        );

        return completed.length;
    };


    const getStatusClass = (status) => {
        if (status === "COMPLETED") return classes.success;
        if (status === "FAILED") return classes.failed;
        if (status === "RUNNING") return classes.running;
        return "";
    };

    return (
        <div className={classes.container}>
            <h2 className={classes.title}>
                Workflow Runs - {appName || appId}
            </h2>

            {/* 🔥 ACTION BUTTONS */}
            <div style={{ marginBottom: 20 }}>
                <button
                    className={classes.button}
                    onClick={() => setShowRun(true)}
                >
                    🚀 Run Workflow
                </button>

                <button
                    className={classes.button}
                    style={{ marginLeft: 10 }}
                    onClick={() => setShowCreate(true)}
                >
                    ➕ Create Workflow
                </button>

                <button
                    className={classes.button}
                    style={{ marginLeft: 10 }}
                    onClick={() => setShowComponent(true)}
                >
                    🧩 Create Component
                </button>
            </div>

            {/* 🔥 TABLE */}
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th className={classes.th}>Run Name</th>
                        <th className={classes.th}>Status</th>
                        <th className={classes.th}>Step</th>
                        <th className={classes.th}>Created</th>
                    </tr>
                </thead>

                <tbody>
                    {runs.length === 0 && (
                        <tr>
                            <td colSpan="4" className={classes.td}>
                                No workflow runs found
                            </td>
                        </tr>
                    )}

                    {runs.map((run) => (
                        <tr
                            key={run.id}
                            className={classes.row}
                            onClick={() => navigate(`/run/${run.id}`)}
                        >
                            <td className={classes.td}>{run.name}</td>

                            <td className={classes.td}>
                                <span
                                    className={`${classes.status} ${getStatusClass(
                                        run.status
                                    )}`}
                                >
                                    {run.status}
                                </span>
                            </td>

                            <td className={classes.td}>
                                {getCurrentStep(run)} / {run.steps.length}
                            </td>

                            <td className={classes.td}>
                                {new Date(run.createdAt).toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>



            {showCreate && (
                <CreateWorkflowModal
                    appId={appId}
                    onClose={() => setShowCreate(false)}

                />
            )}

            {showRun && (
                <RunWorkflowModal
                    appId={appId}
                    onClose={() => setShowRun(false)}
                    onSuccess={fetchRuns}
                />
            )}

            {showComponent && (
                <CreateComponentModal
                    appId={appId}
                    onClose={() => setShowComponent(false)}
                />
            )}
        </div>
    );
}