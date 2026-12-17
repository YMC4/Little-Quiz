import { useEffect, useState } from "react";
import "./Question.css"
import { shuffleArray } from "./Quiz";
export function Question({questionID, questionContent} : {questionID:number, questionContent:any}){

    const [ansArr, setAnsArr] = useState<any[]>([]);
    const [qsn, setQsn] = useState([]);

    

    useEffect(()=>{

        const question = questionContent.question;
        const goodAnswer = questionContent.goodAnswer;
        const answers = questionContent.answers;
        if(answers.length < 4){
            answers.push(goodAnswer)
        }
        
        const completeAnswerArr = shuffleArray(answers);

        setAnsArr(completeAnswerArr)
        setQsn(question);
        console.log(question)
    }, [])

    return(
        <fieldset>
            <legend>Question {questionID}</legend>
            <p>{qsn}</p>

            <div>
                {ansArr.map((ans) =>{
                    console.log(ansArr)
                    return (
                        <div>
                            <label>{ans}</label>
                            <div>
                                <input value={ans} name={`ans-${questionID}`} type="radio"/>
                               
                            </div>
                            
                        </div>
                    )
                })}

            </div>


            <form>
                
            </form>
        
        </fieldset>
    )
}