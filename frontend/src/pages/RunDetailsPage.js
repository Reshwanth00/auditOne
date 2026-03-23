import React, { useState, useEffect } from "react";
import classes from "./RunDetailsPage.module.css";
import {
    getWorkflowById,
    updateWorkflowStep,
} from "../services/api";

export default function RunDetailsPage({ runId }) {
    const [run, setRun] = useState(null);
    const [selectedStep, setSelectedStep] = useState(null);
    const [loading, setLoading] = useState(false);

    // 🔥 FETCH WORKFLOW DETAILS
    const fetchRun = async () => {
        try {
            const res = await getWorkflowById(runId);
            setRun(res.data);
        } catch (err) {
            console.error("Failed to load run", err);
        }
    };

    useEffect(() => {
        if (runId) fetchRun();
    }, [runId]);

    // 🔥 UPDATE STEP API
    const updateStatus = async (status) => {
        try {
            setLoading(true);

            await updateWorkflowStep(runId, selectedStep.step, {
                status,
            });

            await fetchRun(); // 🔥 refresh latest state
            setSelectedStep(null);
        } catch (err) {
            console.error("Update failed", err);
            alert("Failed to update step");
        } finally {
            setLoading(false);
        }
    };

    if (!run) return <p>Loading...</p>;

    return (
        <div className={classes.container}>
            <h2 className={classes.title}>{run.name}</h2>

            <h3>Workflow Steps</h3>

            {/* 🔥 STEP LIST */}
            {run.steps.map((step) => (
                <div
                    key={step.step}
                    className={classes.card}
                    onClick={() => setSelectedStep(step)}
                >
                    <div className={classes.cardHeader}>
                        <div className={classes.stepLeft}>
                            <div className={classes.stepNumber}>
                                {step.step}
                            </div>

                            <div>
                                <div className={classes.stepTitle}>
                                    {step.componentName}
                                </div>
                                <div className={classes.stepSub}>
                                    Step {step.step}
                                </div>
                            </div>
                        </div>

                        <div
                            className={`${classes.statusBadge} ${classes[step.process.status?.toLowerCase()]
                                }`}
                        >
                            {step.process.status}
                        </div>
                    </div>
                </div>
            ))}

            {/* 🔥 MODAL */}
            {selectedStep && (
                <div
                    className={classes.overlay}
                    onClick={() => setSelectedStep(null)}
                >
                    <div
                        className={classes.modal}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* HEADER */}
                        <div className={classes.modalHeader}>
                            <h3>{selectedStep.componentName}</h3>
                            <span
                                className={classes.close}
                                onClick={() => setSelectedStep(null)}
                            >
                                ❌
                            </span>
                        </div>

                        {/* STATUS */}
                        <div className={classes.modalSection}>
                            <p>
                                <b>Status:</b>{" "}
                                <span
                                    className={`${classes.status} ${classes[selectedStep.process.status?.toLowerCase()]
                                        }`}
                                >
                                    {selectedStep.process.status}
                                </span>
                            </p>

                            <p>
                                <b>Message:</b>{" "}
                                {selectedStep.process.message || "-"}
                            </p>
                        </div>

                        {/* LOGS */}
                        <div className={classes.modalSection}>
                            <h4>Logs</h4>
                            <div className={classes.logs}>
                                {selectedStep.process.logs?.length === 0 && (
                                    <div>No logs yet</div>
                                )}

                                {selectedStep.process.logs?.map((log, i) => (
                                    <div key={i}>• {log}</div>
                                ))}
                            </div>
                        </div>

                        {/* ACTIONS */}
                        <div className={classes.modalSection}>
                            <h4>Update Status</h4>

                            <div className={classes.actions}>
                                <button
                                    className={`${classes.btn} ${classes.done}`}
                                    onClick={() => updateStatus("COMPLETED")}
                                    disabled={loading}
                                >
                                    ✓ Done
                                </button>

                                <button
                                    className={`${classes.btn} ${classes.pass}`}
                                    onClick={() => updateStatus("PASSED")}
                                    disabled={loading}
                                >
                                    ✔ Pass
                                </button>

                                <button
                                    className={`${classes.btn} ${classes.fail}`}
                                    onClick={() => updateStatus("FAILED")}
                                    disabled={loading}
                                >
                                    ✕ Fail
                                </button>

                                <button
                                    className={`${classes.btn} ${classes.skip}`}
                                    onClick={() => updateStatus("SKIPPED")}
                                    disabled={loading}
                                >
                                    ⏭ Skip
                                </button>
                            </div>

                            <div className={classes.modalFooter}>
                                <button
                                    className={`${classes.btn} ${classes.cancel}`}
                                    onClick={() => setSelectedStep(null)}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}