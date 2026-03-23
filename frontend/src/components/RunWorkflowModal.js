import React, { useEffect, useState } from "react";
import classes from "./RunWorkflowModal.module.css";
import {
    getWorkflowTemplates,
    getWorkflowTemplateById,
    runWorkflow,
} from "../services/api";

export default function RunWorkflowModal({ appId, onClose, onSuccess }) {
    const [templates, setTemplates] = useState([]);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [runningId, setRunningId] = useState(null);

    // 🔥 FETCH ALL TEMPLATES
    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const res = await getWorkflowTemplates(appId);
                setTemplates(res.data || []);
            } catch (err) {
                console.error("Failed to load templates");
            }
        };

        if (appId) fetchTemplates();
    }, [appId]);

    // 🔥 PREVIEW (GET BY ID)
    const handlePreview = async (id) => {
        try {
            setLoading(true);
            const res = await getWorkflowTemplateById(id);
            setPreview(res.data);
        } catch (err) {
            console.error("Preview failed");
        } finally {
            setLoading(false);
        }
    };

    // 🔥 RUN WORKFLOW
    const handleRun = async (id) => {
        try {
            setRunningId(id);

            await runWorkflow({
                templateId: id,
            });
            onSuccess && onSuccess();
            onClose();
        } catch (err) {
            console.error("Run failed");
            alert("Failed to run workflow");
        } finally {
            setRunningId(null);
        }
    };

    return (
        <div className={classes.overlay} onClick={onClose}>
            <div
                className={classes.modal}
                onClick={(e) => e.stopPropagation()}
            >
                {/* HEADER */}
                <div className={classes.header}>
                    <h3>Run Workflow</h3>
                    <span className={classes.close} onClick={onClose}>
                        ❌
                    </span>
                </div>

                {/* LIST */}
                <div className={classes.list}>
                    {templates.map((wf) => (
                        <div key={wf.id} className={classes.card}>
                            <div className={classes.cardRow}>
                                <div>
                                    <div className={classes.name}>{wf.name}</div>
                                    <div className={classes.meta}>
                                        {wf.steps.length} steps
                                    </div>
                                </div>

                                <div className={classes.actions}>
                                    <button
                                        className={classes.secondaryBtn}
                                        onClick={() => handlePreview(wf.id)}
                                    >
                                        👁 Preview
                                    </button>

                                    <button
                                        className={classes.primaryBtn}
                                        onClick={() => handleRun(wf.id)}
                                        disabled={runningId === wf.id}
                                    >
                                        {runningId === wf.id ? "Running..." : "🚀 Run"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* PREVIEW */}
                {preview && (
                    <div className={classes.preview}>
                        <h4>{preview.name}</h4>

                        {loading ? (
                            <p>Loading...</p>
                        ) : (
                            preview.steps.map((s) => (
                                <div key={s.step} className={classes.stepRow}>
                                    <div className={classes.stepCircle}>
                                        {s.step}
                                    </div>

                                    <div className={classes.stepText}>
                                        {s.componentName}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* FOOTER */}
                <div className={classes.footer}>
                    <button className={classes.cancelBtn} onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}