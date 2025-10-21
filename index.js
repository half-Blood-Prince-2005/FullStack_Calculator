const express = require('express')
const app = express()

require('dotenv').config()
const PORT = process.env.PORT

app.set('view engine', 'ejs')

app.use(express.json())

app.use(express.static('public'))

app.listen(PORT, () => {
    console.log(`App is running at port ${PORT}`)
})

const connectDB = require("./config/database")
connectDB()

app.get('/', (req, res) => {
    res.render('index')
})


const History = require("./models/historyModel")
app.post('/save', async (req, res) => {
    try {
        const { expression, result } = req.body;

        if (!expression || result === undefined)
            return res.status(400).json({ success: false, message: 'Missing data' });

        const historyItem = new History({
            calBody: expression,
            calRes: result
        });

        await historyItem.save();
        res.json({ success: true, message: 'Saved successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

app.get('/history', async (req, res) => {
    try {
        const history = await History.find().sort({ createdAt: -1 }); // latest first
        res.render('history', { history });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error loading history');
    }
});


