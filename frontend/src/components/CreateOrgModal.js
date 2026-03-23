import React, { useState } from "react";
import classes from "./CreateOrgModal.module.css";
import { createOrg } from "../services/api";

export default function CreateOrgModal({ onClose, onSuccess }) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleCreate = async () => {
        if (!name.trim()) return;

        try {
            setLoading(true);

            await createOrg({ name });

            onSuccess && onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
            alert("Failed to create organization");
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
                        Create Organization
                    </div>

                    <span className={classes.close} onClick={onClose}>
                        ❌
                    </span>
                </div>

                {/* INPUT */}
                <div className={classes.inputGroup}>
                    <label className={classes.label}>
                        Organization Name
                    </label>

                    <input
                        className={classes.input}
                        placeholder="Enter organization name"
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