require('dotenv').config()

const app = require('./src/app.js')
const connectdb = require('./src/db/db.js')

const startServer = async () => {
    try {
        await connectdb()

        app.listen(3000, () => {
            console.log("Server running on port 3000")
        })

    } catch (error) {
        console.log("Database connection failed:", error.message)
        process.exit(1)
    }
}

startServer()