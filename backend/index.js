const express = require('express');
const Mainrouter = require('./routes/index');
const cors = require('cors');
const app = express();
const bodyParser = require('body-parser');

app.use(cors());
app.use(express.json());


app.use("/api/v1",Mainrouter);


app.listen('3000', function(){
    console.log("Database connected Successfully");
})