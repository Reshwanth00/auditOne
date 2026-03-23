import React, { useEffect, useState } from "react";
import {
    getApplications,
    getOrgById,
} from "../services/api";
import classes from "./OrgPage.module.css";

import CreateApplicationModal from "../components/CreateApplicationModal";

export default function OrgPage({ orgId, onSelect }) {
    const [apps, setApps] = useState([]);
    const [orgName, setOrgName] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (orgId) {
            fetchOrg();
            fetchApps();
        }
    }, [orgId]);

    const fetchOrg = async () => {
        try {
            const res = await getOrgById(orgId);
            setOrgName(res.data?.name || "");
        } catch (err) {
            console.error("Failed to load org");
        }
    };

    const fetchApps = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await getApplications(orgId);
            setApps(res.data || []);
        } catch (err) {
            setError("Failed to load applications");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={classes.container}>
            <h2 className={classes.title}>
                Applications - {orgName || orgId}
            </h2>

            {/* 🔥 CREATE BUTTON */}
            <button
                className={classes.button}
                style={{ marginBottom: 20 }}
                onClick={() => setShowModal(true)}
            >
                ➕ Create Application
            </button>

            {/* ❌ ERROR */}
            {error && <p className={classes.error}>{error}</p>}

            {/* ⏳ LOADING */}
            {loading && <p>Loading applications...</p>}

            {/* 📭 EMPTY */}
            {!loading && apps.length === 0 && (
                <p>No applications found</p>
            )}

            {/* 📦 LIST */}
            <div className={classes.grid}>
                {apps.map((app) => (
                    <div
                        key={app.id}
                        className={classes.card}
                        onClick={() => onSelect(app)}
                    >
                        <div className={classes.cardTitle}>{app.name}</div>
                        <div className={classes.subText}>
                            Click to manage workflows
                        </div>
                    </div>
                ))}
            </div>

            {/* 🔥 MODAL */}
            {showModal && (
                <CreateApplicationModal
                    orgId={orgId}
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchApps} // 🔥 refresh after create
                />
            )}
        </div>
    );
}