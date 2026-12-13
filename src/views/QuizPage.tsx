import "./Views.css"
import { useState } from "react"
import { Section, SectionHeader } from "../components/Section"
import { QuizForm } from "../components/Form"
import { Quiz } from "../components/Quiz"
import type { ReactNode } from "react"
import type { RequestPackage } from "../ts/api"
import { api } from "../ts/api"
export const QuizPage = () =>{

    const [definedQuiz, setDefinedQuiz] = useState(false);


    function createQuiz(): ReactNode{


        return(
            <Quiz />
        )
    }

    function handleFormSubmit(ev: React.SubmitEvent<HTMLFormElement>){
        ev.preventDefault();    
        const formData = new FormData(ev.currentTarget);
        const numberQuestions = formData.getAll("numberQuestions");
        const questionNature = formData.getAll("questionNature");

        if(numberQuestions.length === 0) alert("Please select the number of questions")
        if(questionNature.length === 0) alert("Please select the nature of the questions")


        const numberOfQuestions : number = Number(numberQuestions[0]);
        const requestBody = JSON.stringify({
            numberOfQuestions : numberOfQuestions,
            questionNature: questionNature,
        })
        
        
        


        let packageToSend : RequestPackage = {
            url : "/fetch/quiz",
            headers: {"Content-Type": "application/json"},
            method:"POST",
            body:requestBody
        }

        api.fetch(packageToSend);

        console.log(numberQuestions, questionNature)
    }




    return(
        <div className="page">
            <SectionHeader
            
            title="Quiz"
            desc="Create and do a quiz."
            />

            <Section>
                <QuizForm formSubmitHandler={handleFormSubmit}/>

                {definedQuiz ? createQuiz() : null}
            </Section>
            
        </div>
    )
}