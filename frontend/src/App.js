import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  useNavigate,
  useParams,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import OrgPage from "./pages/OrgPage";
import ApplicationPage from "./pages/ApplicationPage";
import RunDetailsPage from "./pages/RunDetailsPage";
import classes from './App.module.css';

// 🔥 IMPORT APIs
import { getOrgById, getApplicationById } from "./services/api";

function App() {
  return (
    <div className={classes.container}>
      {/* HEADER */}
      <div className={classes.header}>
        <h2>⚙️ Workflow Builder</h2>
      </div>

      {/* ROUTES */}
      <div className={classes.content}>
        <Routes>
          <Route path="/" element={<HomeWrapper />} />
          <Route path="/org/:orgId" element={<OrgWrapper />} />
          <Route path="/app/:appId" element={<AppWrapper />} />
          <Route path="/run/:runId" element={<RunDetailsWrapper />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

//
// ================= WRAPPERS =================
//

function HomeWrapper() {
  const navigate = useNavigate();

  return (
    <HomePage
      onSelect={(org) => navigate(`/org/${org.id}`)}
    />
  );
}

// 🔥 ORG WRAPPER (FETCH ORG NAME)
function OrgWrapper() {
  const navigate = useNavigate();
  const { orgId } = useParams();

  const [orgName, setOrgName] = useState("");

  useEffect(() => {
    const fetchOrg = async () => {
      try {
        const res = await getOrgById(orgId);
        setOrgName(res.data?.name || "");
      } catch {
        console.error("Failed to load org");
      }
    };

    if (orgId) fetchOrg();
  }, [orgId]);

  return (
    <>
      <div style={{ marginBottom: 15 }}>
        <span
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => navigate("/")}
        >
          Organizations
        </span>

        {" > "}
        <span>{orgName || "Loading..."}</span>
      </div>

      <OrgPage
        orgId={orgId}
        onSelect={(app) => navigate(`/app/${app.id}`)}
      />
    </>
  );
}

// 🔥 APP WRAPPER (FETCH ORG + APP NAME)
function AppWrapper() {
  const navigate = useNavigate();
  const { appId } = useParams();

  const [appName, setAppName] = useState("");
  const [orgName, setOrgName] = useState("");

  useEffect(() => {
    const fetchApp = async () => {
      try {
        const res = await getApplicationById(appId);
        const app = res.data;

        setAppName(app?.name || "");

        // 🔥 ALSO FETCH ORG NAME
        if (app?.orgId) {
          const orgRes = await getOrgById(app.orgId);
          setOrgName(orgRes.data?.name || "");
        }
      } catch {
        console.error("Failed to load app/org");
      }
    };

    if (appId) fetchApp();
  }, [appId]);

  return (
    <>
      <div style={{ marginBottom: 15 }}>
        <span
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => navigate("/")}
        >
          Organizations
        </span>

        {" > "}
        <span
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => navigate(-1)}
        >
          {orgName || "Loading..."}
        </span>

        {" > "}
        <span>{appName || "Loading..."}</span>
      </div>

      <ApplicationPage appId={appId} />
    </>
  );
}

// 🔥 RUN DETAILS WRAPPER (we’ll enhance later if needed)
function RunDetailsWrapper() {
  const { runId } = useParams();
  return <RunDetailsPage runId={runId} />;
}