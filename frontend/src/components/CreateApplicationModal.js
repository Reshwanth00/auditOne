import React, { useState } from "react";
import classes from "./CreateApplicationModal.module.css";
import { createApplication } from "../services/api";

export default function CreateApplicationModal({ orgId, onClose, onSuccess }) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleCreate = async () => {
        if (!name.trim()) return;

        try {
            setLoading(true);

            await createApplication({
                name,
                orgId,
            });

            onSuccess && onSuccess(); // 🔥 REFRESH LIST
            onClose();
        } catch (err) {
            console.error(err);
            alert("Failed to create application");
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
                    <div className={classes.title}>
                        Create Application
                    </div>

                    <span className={classes.close} onClick={onClose}>
                        ❌
                    </span>
                </div>

                {/* INPUT */}
                <div className={classes.inputGroup}>
                    <label className={classes.label}>
                        Application Name
                    </label>

                    <input
                        className={classes.input}
                        placeholder="Enter application name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                {/* FOOTER */}
                <div className={classes.footer}>
                    <button
                        className={classes.cancelBtn}
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className={classes.primaryBtn}
                        onClick={handleCreate}
                        disabled={!name.trim() || loading}
                    >
                        {loading ? "Creating..." : "Create"}
                    </button>
                </div>
            </div>
        </div>
    );
}