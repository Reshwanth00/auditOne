import React, { useEffect, useState } from "react";
import { getOrgs, createOrg } from "../services/api";
import classes from "./HomePage.module.css";
import CreateOrgModal from "../components/CreateOrgModal";

export default function HomePage({ onSelect }) {
    const [orgs, setOrgs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchOrgs();
    }, []);

    const fetchOrgs = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await getOrgs();
            setOrgs(res.data || []);
        } catch (err) {
            setError("Failed to load organizations");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={classes.container}>
            <h2 className={classes.title}>Organizations</h2>

            {/* 🔥 CREATE BUTTON */}
            <button
                className={classes.button}
                onClick={() => setShowModal(true)}
                style={{ marginBottom: 20 }}
            >
                ➕ Create Organization
            </button>

            {/* ❌ ERROR */}
            {error && <p className={classes.error}>{error}</p>}

            {/* ⏳ LOADING */}
            {loading && <p>Loading organizations...</p>}

            {/* 📭 EMPTY */}
            {!loading && orgs.length === 0 && (
                <p className={classes.empty}>No organizations found</p>
            )}

            {/* 📦 LIST */}
            <div className={classes.grid}>
                {orgs.map((org) => (
                    <div
                        key={org.id}
                        className={classes.card}
                        onClick={() => onSelect(org)}
                    >
                        <div className={classes.cardTitle}>{org.name}</div>
                        <div className={classes.subText}>
                            Click to view applications
                        </div>
                    </div>
                ))}
            </div>

            {/* 🔥 MODAL */}
            {showModal && (
                <CreateOrgModal
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchOrgs}
                />
            )}
        </div>
    );
}