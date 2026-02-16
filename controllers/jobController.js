const Job = require("../models/Job");

// 1. Create a new job
exports.createJob = async (req, res) => {
  try {
    const newJob = new Job(req.body);
    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. List all jobs (Active only)
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ archived: false }).sort({
      status: 1,
      submittedDate: -1,
    }); // Sort by status then date
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Update a single job
exports.updateJob = async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedJob);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. Batch Update (Update status of multiple jobs)
exports.batchUpdateStatus = async (req, res) => {
  const { ids, status } = req.body;
  try {
    await Job.updateMany({ _id: { $in: ids } }, { $set: { status: status } });
    res.json({ message: "Batch update successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5. Archive a job (Soft Delete)
exports.archiveJob = async (req, res) => {
  try {
    await Job.findByIdAndUpdate(req.params.id, { archived: true });
    res.json({ message: "Job archived" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6. Filter by Status
exports.filterJobs = async (req, res) => {
  const { status } = req.params;
  try {
    const jobs = await Job.find({ status: status, archived: false });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
