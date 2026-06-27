const express = require('express')
const cors = require('cors')

const app = express()
app.use(express.json());
app.use(cors())

app.get("/api/profile",(req, res) => {

    const fullname = "กนกพงศ์ บุญร่วม"
    const nickname = "น้ำปั่น";

    res.json({
        "fullname": fullname,
        "nickname": nickname
    });
})
app.listen(3000, () => {
    console.log("Server profile started successfully");
})