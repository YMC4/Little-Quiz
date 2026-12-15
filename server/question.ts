
import { QuestionNature } from "../src/ts/Questions.ts"
import type { Request, Response, NextFunction } from "express";
import { read } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
export interface IQuestion {
    question:string,
    answers: string[],
    goodAnswer: string,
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
    constructor(question:string, answers:string[],goodAnswer:string ,subject:QuestionNature){
        this.question = question;
        this.answers = answers;
        this.goodAnswer = goodAnswer;
        this.subject = subject;
    }
    question : string;
    answers: string[];
    subject: QuestionNature;
    goodAnswer: string;
}


export const QuestionsDB = {


    async fetchQuestions(numberQuestionPerSubject: number[]){


        const completeQuestionArray: any[] = []
        for(let i = 0; i < numberQuestionPerSubject.length; i++){
            const numberOfQuestion = numberQuestionPerSubject[i];
            
            let questionArray;
            if(numberOfQuestion !== 0) questionArray = await QuestionsDB.fetchNRandomQuestionFromFile(i as QuestionNature, numberOfQuestion);
            completeQuestionArray.push(questionArray)
        }

        console.log("good answers", completeQuestionArray, numberQuestionPerSubject)
        

        return completeQuestionArray;
    },


    async fetchNRandomQuestionFromFile(questionNature:QuestionNature, numberOfQuestion:number){
        const fileName = questionNatureDict[questionNature];
        const filePath = path.join(import.meta.dirname, "data", fileName)

        const questionContent = JSON.parse(await readFile(filePath,'utf-8'));
        const questionContentLength = questionContent.length;
        console.log(questionContent, questionContentLength)
        let i = 0;
        let questionIdArray: number[] = [];

        while(i < numberOfQuestion){
        
            const randomId = Math.floor(Math.random() * (questionContentLength));
            if(!questionIdArray.includes(randomId)){
                questionIdArray.push(randomId);
                i++;
            }
        }
       
        const questions = questionIdArray.map((id) => questionContent[id])
        const questionsArray = await QuestionsDB.fetchNRandomAnswerFromFile(questionNature, questions)
        
        return questionsArray;
    },

    //Need to readjust this function because it return the full Question array, which is not what the name tell what the function do
    async fetchNRandomAnswerFromFile(questionNature: QuestionNature, questionsList:Record<string, string>[]){
        const filePath = path.join(import.meta.dirname, "data", "random_answer.json")

        const questionListLength = questionsList.length-1;

        const answerContent = JSON.parse(await readFile(filePath,'utf-8'));
        const answerRow = answerContent[String(questionNature)];

        console.log("answerRow", answerRow)
        const completeQuestionList: Question[] = [];
        for(let i = 0; i <= questionListLength; i++){

            const tempAnswerArray: string[] = [];
            let j = 0;
            while(j < 3){
                const randomValue = Math.floor(Math.random() * (answerRow.length));
                const randomAnswer = answerRow[randomValue]

                if(!tempAnswerArray.includes(randomAnswer) && randomAnswer !== questionsList[i].answer){
                    tempAnswerArray.push(randomAnswer)
                    j++;
                };
                
            }
            completeQuestionList.push(new Question(questionsList[i].question, tempAnswerArray, questionsList[i].answer, questionNature))
            
            console.log("ojweird", completeQuestionList)


        }

        

        return completeQuestionList
    },




    async getAllQuestions(req:Request, res:Response, next:NextFunction){

        const requestBody = req.body;
        

        const numberOfQuestion = Number(requestBody.numberOfQuestions);
        const questionNature = requestBody.questionNature.map((val:string) => Number(val));
        
        const arrayLength = questionNature.length;
        let numberQuestionPerSubject : number[] = Array.from({length:Object.keys(QuestionNature).length/2}, () =>0); 
        
        for(let i = 0; i < numberOfQuestion; i++){
            const randomValue = Math.floor(Math.random() * (arrayLength));
            numberQuestionPerSubject[questionNature[randomValue]] += 1;
            
        }


        const questionArray : Question[] = await QuestionsDB.fetchQuestions(numberQuestionPerSubject)
        console.log('in getAllQuestions', questionArray)
        console.log('before init', questionArray)
        req.responsePackage = questionArray;

        next();
    },


    async getQuestionListBySubject(subject: QuestionNature){





    }





}