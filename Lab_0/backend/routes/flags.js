const express = require('express');
const router = express.Router();

// Store submitted flags (in memory - replace with database in production)
const submittedFlags = new Set();

// Flag validation endpoints
router.post('/submit', (req, res) => {
    const { flagNumber, value } = req.body;
    
    // Simple flag validation - replace with actual flag values
    const flags = {
        flag1: 'X34V_mlnz',
        flag2: 'Z04_Opl',
        flag3: 'Nf_a12lk',
        flag4: 'Cca31q_B',
        flag5: 'c4h_K8i'
    };

    if (flags[`flag${flagNumber}`] === value) {
        submittedFlags.add(flagNumber);
        res.json({ 
            success: true, 
            message: 'Flag submitted successfully',
            submittedFlags: Array.from(submittedFlags)
        });
    } else {
        res.json({ 
            success: false, 
            message: 'Invalid flag' 
        });
    }
});

// Get progress endpoint
router.get('/progress', (req, res) => {
    res.json({
        submittedFlags: Array.from(submittedFlags)
    });
});

// Reset progress endpoint
router.post('/reset', (req, res) => {
    submittedFlags.clear();
    res.json({
        success: true,
        message: 'Progress reset successfully'
    });
});

module.exports = router;