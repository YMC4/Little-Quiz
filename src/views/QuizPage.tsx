import "./Views.css"
import { Section, SectionHeader } from "../components/Section"
import { QuizForm } from "../components/Form"
export const QuizPage = () =>{
    return(
        <div className="page">
            <SectionHeader
            
            title="Quiz"
            desc="Create and do a quiz."
            />

            <Section>
                <QuizForm>
                    
                </QuizForm>
            </Section>
            
        </div>
    )
}