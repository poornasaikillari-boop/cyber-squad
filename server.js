const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/medicine_store")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Medicine Schema
const medicineSchema = new mongoose.Schema({
    name: String,
    company: String,
    price: Number,
    quantity: Number
});

const Medicine = mongoose.model("Medicine", medicineSchema);

// Home Route
app.get("/", (req, res) => {
    res.send("Medicine Store Backend Running");
});

// Add Medicine
app.post("/medicines", async (req, res) => {
    const medicine = new Medicine(req.body);
    await medicine.save();

    res.json({
        success: true,
        message: "Medicine Added"
    });
});

// Get All Medicines
app.get("/medicines", async (req, res) => {
    const medicines = await Medicine.find();
    res.json(medicines);
});

// Get Medicine By ID
app.get("/medicines/:id", async (req, res) => {
    const medicine = await Medicine.findById(req.params.id);
    res.json(medicine);
});

// Update Medicine
app.put("/medicines/:id", async (req, res) => {
    await Medicine.findByIdAndUpdate(
        req.params.id,
        req.body
    );

    res.json({
        success: true,
        message: "Medicine Updated"
    });
});

// Delete Medicine
app.delete("/medicines/:id", async (req, res) => {
    await Medicine.findByIdAndDelete(req.params.id);

    res.json({
        success: true,
        message: "Medicine Deleted"
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
