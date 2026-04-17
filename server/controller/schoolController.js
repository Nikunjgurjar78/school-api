const School = require('../models/schoolModel');
const { calculateDistance } = require('../calculate/distance');

exports.addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        // Validation logic
        if (!name || !address || isNaN(latitude) || isNaN(longitude)) {
            return res.status(400).json({ message: "Invalid input data" });
        }

        await School.create({ name, address, latitude, longitude });
        res.status(201).json({ message: "School added successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error adding school", error: error.message });
    }
};

exports.listSchools = async (req, res) => {
    try {
        const userLat = parseFloat(req.query.latitude);
        const userLon = parseFloat(req.query.longitude);

        if (isNaN(userLat) || isNaN(userLon)) {
            return res.status(400).json({ message: "User location is required" });
        }

        const schools = await School.getAll();
        
        const sortedSchools = schools.map(school => {
            const distance = calculateDistance(userLat, userLon, school.latitude, school.longitude);
            return { ...school, distance };
        }).sort((a, b) => a.distance - b.distance);

        res.status(200).json(sortedSchools);
    } catch (error) {
        res.status(500).json({ message: "Error fetching schools", error: error.message });
    }
};