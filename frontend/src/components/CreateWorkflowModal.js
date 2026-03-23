import React, { useEffect, useState } from "react";
import classes from "./CreateWorkflowModal.module.css";
import { getComponents, createWorkflowTemplate } from "../services/api";

export default function CreateWorkflowModal({ appId, onClose }) {
    const [name, setName] = useState("");
    const [steps, setSteps] = useState([]);
    const [components, setComponents] = useState([]);
    const [loading, setLoading] = useState(false);


    console.log(appId, "this is inside a app");

    // 🔥 FETCH COMPONENTS
    useEffect(() => {
        const fetchComponents = async () => {
            try {
                const res = await getComponents(appId);
                setComponents(res.data || []);
            } catch (err) {
                console.error("Failed to load components");
            }
        };

        if (appId) fetchComponents();
    }, [appId]);

    // ADD STEP
    const addStep = () => {
        setSteps([
            ...steps,
            { step: steps.length + 1, componentId: "", componentName: "" },
        ]);
    };

    // UPDATE STEP COMPONENT
    const updateStep = (index, componentId) => {
        const selected = components.find((c) => c.id === componentId);

        const updated = [...steps];
        updated[index] = {
            ...updated[index],
            componentId: selected.id,
            componentName: selected.name,
        };

        setSteps(updated);
    };

    // SAVE WORKFLOW
    const handleSave = async () => {
        if (!name.trim() || steps.length === 0) return;

        try {
            setLoading(true);

            await createWorkflowTemplate({
                name,
                appId,
                orgId: "dummy-org-id", // 🔥 replace later
                steps,
            });

            onClose();
        } catch (err) {
            console.error(err);
            alert("Failed to create workflow");
        } finally {
            setLoading(false);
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
                    <h3>Create Workflow</h3>
                    <span className={classes.close} onClick={onClose}>
                        ❌
                    </span>
                </div>

                {/* NAME */}
                <div className={classes.formGroup}>
                    <label>Workflow Name</label>
                    <input
                        className={classes.input}
                        placeholder="Enter workflow name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                {/* ADD STEP */}
                <button className={classes.addBtn} onClick={addStep}>
                    ➕ Add Step
                </button>

                {/* STEPS */}
                <div className={classes.steps}>
                    {steps.map((s, i) => (
                        <div key={i} className={classes.stepRow}>
                            <div className={classes.stepNumber}>
                                {s.step}
                            </div>

                            <select
                                className={classes.select}
                                value={s.componentId}
                                onChange={(e) =>
                                    updateStep(i, e.target.value)
                                }
                            >
                                <option value="">Select Component</option>
                                {components.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>

                {/* FOOTER */}
                <div className={classes.footer}>
                    <button className={classes.cancelBtn} onClick={onClose}>
                        Cancel
                    </button>

                    <button
                        className={classes.primaryBtn}
                        onClick={handleSave}
                        disabled={!name || steps.length === 0 || loading}
                    >
                        {loading ? "Saving..." : "💾 Save Workflow"}
                    </button>
                </div>
            </div>
        </div>
    );
}