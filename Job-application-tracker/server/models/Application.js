const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    company: {
        type: String,
        required: [true, "Company name is required."],
        trim: true
    },
    role: {
        type: String,
        required: [true, "Role is required."],
        default: "Software Engineer"
        
    },
    status: {
        type: String,
        enum: ["Applied", "Interviewing", "Offered", "Rejected"],
        default: "Applied"
    },
    appliedDate: {
        type: Date,
        default: Date.now
    } 
});

module.exports = mongoose.model('Application', applicationSchema);