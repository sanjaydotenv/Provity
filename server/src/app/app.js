import express from "express";
import cookieParser from "cookie-parser";
import path from "path";

import authRoutes from "../../src/routes/auth.user.js";
import flowRoutes from "../../src/routes/flow.routes.js";
import managementRoutes from "../../src/routes/management.routes.js";
import formeRoutes from "../../src/routes/forme.routes.js";
import manageRoutes from "../../src/routes/manage.routes.js";
import agentRoutes from "../../src/routes/agent.routes.js";
import voiceRoutes from "../../src/routes/voice.route.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

// Static audio files serve karna
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Existing routes
app.use("/api/auth", authRoutes);
app.use("/api/flow", flowRoutes);
app.use("/api/management", managementRoutes);
app.use("/api/forme", formeRoutes);
app.use("/api/manage", manageRoutes);
app.use("/api/agent", agentRoutes);

// Voice route
app.use("/api", voiceRoutes);

export default app;
