import dotenv from "dotenv";
import express from "express";
import cors from "cors";
dotenv.config();

const app = express();
const PORT = 4040;


app.use(cors());
app.use(express.json());


app.get("/", (req,res)=> {
    res.json({status: "ok" , message: "server is running"})
}),

app.get("/my-hobby", (req,res)=> {
    res.json({hobby: "cekva"})
})



app.listen(PORT,()=> {
    console.log('server is listining on http://localhost:${PORT}');
    
})