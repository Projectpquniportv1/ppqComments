
import express from "express";
import messageMe from "./messageMe.js";


const app = express();

app.get("/", (req, res) => {
    res.send("Hello, World!");
});


app.post("/", express.json(), messageMe);



const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});