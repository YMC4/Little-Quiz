import "./Views.css"
import { useState } from "react"
import { Section, SectionHeader } from "../components/Section"
import { QuizForm } from "../components/Form"
import { Quiz } from "../components/Quiz"
import type { ReactNode } from "react"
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