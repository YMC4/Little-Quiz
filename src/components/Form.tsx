import "./Form.css"
import { QuestionNature } from "../ts/Questions"


export const Form = ({title, children, onSubmitHandler} : {title:string, children:any, onSubmitHandler:(ev: React.SubmitEvent<HTMLFormElement>) => void}) =>{


    return(
        <form className="form" onSubmit={onSubmitHandler}>
            <h3 className="form__title">{title}</h3>
            {children}
        </form>
    )
}


export const QuizForm = () =>{

    function handleFormSubmit(ev: React.SubmitEvent<HTMLFormElement>){
        ev.preventDefault();    
        const formData = new FormData(ev.currentTarget);
        
        const numberQuestions = formData.getAll("numberQuestions");
        const questionNature = formData.getAll("questionNature");


        


        console.log(numberQuestions, questionNature)
    }


    return(
        <Form title="Create a Quiz" onSubmitHandler={handleFormSubmit}>

        <fieldset className="form__fieldset">
            <legend className="form__legend">Number of questions</legend>
            <div>  
                <label>10 Questions</label>
                <input name="numberQuestions" value={10} type="radio" />
            </div>
            
            <div>  
                <label>20 Questions</label>
                <input name="numberQuestions" value={20} type="radio" />
            </div>

            <div>  
                <label>30 Questions</label>
                <input name="numberQuestions" value={30} type="radio" />
            </div>
        </fieldset>


        <fieldset>
            <legend className="form__legend">Nature of questions</legend>
            <div>  
                <label>Math Problems</label>
                <input name="questionNature" value={QuestionNature.Math} type="checkbox" />
            </div>
            
            <div>  
                <label>City Capitals</label>
                <input name="questionNature" value={QuestionNature.Capitals} type="checkbox" />
            </div>

            <div>  
                <label>Historical Dates</label>
                <input name="questionNature" value={QuestionNature.HistoricDate} type="checkbox" />
            </div>

            <div>  
                <label>Historical Landmarks</label>
                <input name="questionNature" value={QuestionNature.HistoricLandmark} type="checkbox" />
            </div>

            <div>  
                <label>Hockey Teams City</label>
                <input name="questionNature" value={QuestionNature.Hockey} type="checkbox" />
            </div>
        </fieldset>

        <button type="submit">Start Quiz!</button>
        

        </Form>
    )
}

