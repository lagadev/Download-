const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// API Endpoint: /api/userlink
app.get('/api/userlink', async (req, res) => {
    const videoUrl = req.query.url;

    if (!videoUrl) {
        return res.status(400).json({ 
            status: "error", 
            message: "অনুগ্রহ করে 'url' প্যারামিটারটি দিন। উদাহরণ: /api/userlink?url=LINK_HERE" 
        });
    }

    try {
        const response = await axios.post('https://api.cobalt.tools/', {
            url: videoUrl,
            videoQuality: '720',
            filenamePattern: 'basic',
            isAudioOnly: false,
            disableMetadata: false
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Referer': 'https://cobalt.tools/',
                'Origin': 'https://cobalt.tools/'
            }
        });

        // Cobalt থেকে আসা রেসপন্স সরাসরি ইউজারের কাছে পাঠানো
        res.json(response.data);
        
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Cobalt API-তে রিকোয়েস্ট পাঠাতে সমস্যা হয়েছে।",
            details: error.response ? error.response.data : error.message
        });
    }
});

// রুট পাথ চেক করার জন্য (ঐচ্ছিক)
app.get('/', (req, res) => {
    res.send('Cobalt Vercel API is live! Use /api/userlink?url=YOUR_URL');
});

module.exports = app;

