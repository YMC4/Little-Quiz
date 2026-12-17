import express from "express"
import type { Request, Response } from "express"
import cors from "cors"
import { QuestionsDB } from "./question.ts";


const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());


interface ResponseBody {
    status: number,
    payload: any;
}

app.post("/fetch/quiz", QuestionsDB.getAllQuestions ,(req : Request, res : Response) =>{

    const responseBody : ResponseBody = {
        status:200,
        payload:req.responsePackage,
    }
    const plain = JSON.parse(JSON.stringify(req.responsePackage));
    console.dir(plain, { depth: null });
    res.json(responseBody);
})




app.listen(3000, () => console.log('Server is listening on port 3000'));