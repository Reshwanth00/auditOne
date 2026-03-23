import React, { useState } from "react";
import classes from "./Modal.module.css";
import axios from "axios";
import { createComponent } from "../services/api";



export default function CreateComponentModal({ appId, onClose }) {
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [loading, setLoading] = useState(false);






    const handleSave = async () => {
        if (!name.trim()) return;

        try {
            setLoading(true);


            await createComponent({
                name,
                type: "scanner",
                description: desc,
                appId,
            });


            onClose();
        } catch (err) {
            console.error(err);
            alert("Failed to create component");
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
                    <h3>Create Component</h3>
                    <span className={classes.close} onClick={onClose}>
                        ❌
                    </span>
                </div>

                {/* FORM */}
                <div className={classes.form}>
                    <div className={classes.formGroup}>
                        <label className={classes.label}>Name</label>
                        <input
                            className={classes.input}
                            placeholder="Component name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className={classes.formGroup}>
                        <label className={classes.label}>Description</label>
                        <textarea
                            className={classes.textarea}
                            placeholder="Description"
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                        />
                    </div>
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
                        onClick={handleSave}
                        disabled={!name.trim() || loading}
                    >
                        {loading ? "Saving..." : "💾 Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}