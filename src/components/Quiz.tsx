import "./Quiz.css"
import { useState } from "react";


export const Quiz = ({quizContent} : {quizContent:any}) =>{
    const [quizQuestions, setQuizQuestions] = useState(returnRandomQuestionArray(quizContent));
    console.log(quizQuestions)

    




    return(
        <div>
            <h1>Quiz</h1>
        </div>
    )
}

function returnRandomQuestionArray(questionArray : any){
    let questionCount:number = 0;

    const curedQuestionArray = questionArray.filter((question:any[]) =>{
        if(question !== undefined && question !== null){
            questionCount += question.length;
            return question;
            };
    });


    const numberOfQuestionNature = curedQuestionArray.length;
    let combinedArray: any[] = [];
    for(let i = 0; i < numberOfQuestionNature; i++){
        combinedArray = combinedArray.concat(curedQuestionArray[i])
    }

    console.log(combinedArray)
    if(combinedArray){
        const finalQuestionArray = shuffleArray(combinedArray);
        return finalQuestionArray;
    }
    



}


function shuffleArray(arr:any[]){
    console.log(arr)
    const arrCopy = [...arr]
    const arrLength = arr.length;
    const selectedQuestions: number[] = [];
    let shuffledArray: any[] = [];
    for(let i = 0; i < arrLength; i++){
        const newArrLength = arrCopy.length;
        let randomValue = Math.floor(Math.random() * (newArrLength));
        while(selectedQuestions.includes(randomValue)){
            randomValue = Math.floor(Math.random() * (newArrLength));
        }
        

        const randomQuestion = arrCopy[randomValue];
        shuffledArray.push(randomQuestion);
        selectedQuestions.push(randomValue);

    }
    return shuffledArray;

}