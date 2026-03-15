const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Application = require('./models/Application'); // Import your model
require('dotenv').config();


const app = express();
const PORT = process.env.port || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
// GET all applications
app.get('/api/applications', async (req, res) => {
    try {
        const applications = await Application.find().sort({ appliedDate: -1 }); // Fetch all applications from MongoDB sorted by appliedDate descending
        res.status(200).json(applications);
    } catch (err) {
        res.status(500).json({ message: "Error fetching applications", error: err.message });
    }
});

// POST a new application
app.post('/api/applications', async (req, res) => {
    const { company, role, status } = req.body;
    try {
        const newApplication = new Application({ company, role, status });
        const savedApplication = await newApplication.save(); // Save the new application to MongoDB
        res.status(201).json(savedApplication); // Return the saved application with 201 status code (Created)
    } catch (err) {
        res.status(400).json({ message: "Error creating application", error: err.message }); // 400 means "Bad Request"
    }
});
// PUT update an application by ID
app.put('/api/applications/:id', async (req, res) => {
    const { id } = req.params; // Extract ID from URL
    const { company, role, status } = req.body; // Extract updated data from request body

    try {
        const updatedApplication = await Application.findByIdAndUpdate(
            id,
            { company, role, status },
            { new: true, runValidators: true } // Return the updated document and run validators
        );

        if (!updatedApplication) {
            return res.status(404).json({ message: "Application not found." }); // 404 means "Not Found"
        }

        res.status(200).json(updatedApplication); // Return the updated application with 200 status code (OK)
    } catch (err) {
        res.status(400).json({ message: "Error updating application", error: err.message }); // 400 means "Bad Request"
    } 
})

// DELETE an application by ID
app.delete('/api/applications/:id', async (req, res) => {
    const { id } = req.params; // Extract ID from URL

    try {
        const deletedApplication = await Application.findByIdAndDelete(id); // Delete the application from MongoDB

        if (!deletedApplication) {
            return res.status(404).json({ message: "Application not found." }); // 404 means "Not Found"
        }

        res.status(200).json({ message: "Application deleted successfully." }); // Return success message with 200 status code (OK)
    } catch (err) {
        res.status(400).json({ message: "Error deleting application", error: err.message }); // 400 means "Bad Request"
    }
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});