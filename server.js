const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/crm");

const Lead = mongoose.model("Lead", {
  name: String,
  email: String,
  status: String,
  notes: String,
});

app.post("/add-lead", async (req, res) => {
  const lead = new Lead(req.body);
  await lead.save();
  res.send("Lead added");
});

app.get("/leads", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});
app.delete("/delete/:id", async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(5000, () => console.log("Server running on port 5000"));