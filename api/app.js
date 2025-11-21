const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config()
const handleupload = require("./routes/upload");
const multer = require('multer');
const upload = multer({storage: multer.memoryStorage()});
const port = process.env.PORT

app.post("/process", upload.single("file"),async (req, res) =>{
    const result = await handleupload(req.file);
    res.json(result);
});
app.listen(port, ()=> {
    console.log("Server started")
})


