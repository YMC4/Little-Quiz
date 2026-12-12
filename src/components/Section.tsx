import "./Section.css"



export const Section = ({children} : {children:(any | null)}) =>{



    return(
        <section className="page__section">
            {children}
        </section>
    )
}

export const SectionHeader = ({title, desc=null} : {title:string, desc:(string | null)}) =>{



    return(
        <header className="page__section page__section--header">
            <h2>{title}</h2>
            <p>{desc}</p>
        </header>
    )
}

