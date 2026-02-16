const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const jobController = require("./controllers/jobController");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // frontend

// MongoDB Connection
// Note: We use the encoded password you created earlier
const uri =
  "mongodb+srv://Egonconradie:Micro13za%23%23@cluster0.xksibsz.mongodb.net/maintenanceDB?retryWrites=true&w=majority";

mongoose
  .connect(uri)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("Could not connect to MongoDB:", err));

// --- ....ROUTES.... ---

// Create
app.post("/api/jobs", jobController.createJob);

// Read (All)
app.get("/api/jobs", jobController.getJobs);

// Read (Filter by Status)
app.get("/api/jobs/filter/:status", jobController.filterJobs);

// Update (Single)
app.put("/api/jobs/:id", jobController.updateJob);

// Update (Batch)
app.put("/api/jobs/batch/update", jobController.batchUpdateStatus);

// Delete (Archive)
app.delete("/api/jobs/:id", jobController.archiveJob);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
