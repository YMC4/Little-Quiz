
import { QuestionNature } from "../src/ts/Questions.ts"
import type { Request, Response, NextFunction } from "express";
import { read } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
interface IQuestion {
    question:string,
    answers: string[],
    subject: QuestionNature
}



const questionNatureDict = {
    [QuestionNature.Capitals] : "question_capital.json",
    [QuestionNature.HistoricDate] : "question_dates.json",
    [QuestionNature.HistoricLandmark] : "question_landmark.json",
    [QuestionNature.Hockey] : "question_teams.json",
    [QuestionNature.Math] : "question_math.json",
}



class Question implements IQuestion{
    constructor(question:string, answers:string[], subject:QuestionNature){
        this.question = question;
        this.answers = answers;
        this.subject = subject;
    }
    question : string;
    answers: string[];
    subject: QuestionNature;

}


export const QuestionsDB = {


    async fetchQuestions(numberQuestionPerSubject: number[]){


        for(let i = 0; i < numberQuestionPerSubject.length; i++){
            const numberOfQuestion = numberQuestionPerSubject[i];

            
            QuestionsDB.fetchNRandomQuestionFromFile(i as QuestionNature, numberOfQuestion);


        }


    },


    async fetchNRandomQuestionFromFile(questionNature:QuestionNature, numberOfQuestion:number){
        const fileName = questionNatureDict[questionNature];
        const filePath = path.join(import.meta.dirname, "data", fileName)
        console.log(filePath)

        const fileContent = JSON.parse(await readFile(filePath,'utf-8'));

        console.log(fileContent)

    },




    async getAllQuestions(req:Request, res:Response, next:NextFunction){

        const requestBody = req.body;
        

        const numberOfQuestion = Number(requestBody.numberOfQuestions);
        const questionNature = requestBody.questionNature.map((val:string) => Number(val));
        let questionArray : IQuestion[];
        
        const arrayLength = questionNature.length;
        let numberQuestionPerSubject : number[] = Array.from({length:arrayLength}, () =>0); 
        for(let i = 0; i < numberOfQuestion; i++){
            const randomValue = Math.floor(Math.random() * (arrayLength))
            numberQuestionPerSubject[randomValue] += 1;
        }


        await QuestionsDB.fetchQuestions(numberQuestionPerSubject)

        console.log("ok, it done", numberQuestionPerSubject)
        next();
    },


    async getQuestionListBySubject(subject: QuestionNature){





    }





}