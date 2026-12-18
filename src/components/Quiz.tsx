import "./Quiz.css"
import { useState } from "react";
import { Question } from "./Question";

export const Quiz = ({quizContent} : {quizContent:any}) =>{
    const [quizQuestions, setQuizQuestions] = useState<any[]>(returnRandomQuestionArray(quizContent));
    const [isResultsUp, setIsResultUp] = useState(false)
    console.log(quizQuestions)

    function handleQuestion(ev : any){
        let points = 0;
        ev.preventDefault();
        alert('done!')
        console.log(ev.target)
        const form = new FormData(ev.currentTarget);
        

        for(let i = 0; i < quizQuestions.length; i++){
            console.log(i)
            console.log(form.getAll(`ans-${i+1}`), quizQuestions[i].goodAnswer)
            if(quizQuestions[i].goodAnswer === form.getAll(`ans-${i+1}`)[0]){
                points++;
            }
        }

        setIsResultUp(true);
        alert(`You have ${points} points on ${quizQuestions.length}`);


    }

    return(
        (isResultsUp ? <form onSubmit={handleQuestion}>
            <h1>Quiz</h1>
            {(quizQuestions !== undefined || quizQuestions !== null) ? quizQuestions.map((question, id) => <Question questionID={id+1}  questionContent={question}/>) : null}
            <button type="submit">Complete Quiz</button>
        </form>
        :
        null
        
    ))
        
}

function returnRandomQuestionArray(questionArray : any): any{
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


export function shuffleArray(arr:any[]){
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