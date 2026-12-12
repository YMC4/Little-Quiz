import { Link } from "react-router"
import "./Header.css"
export type HeaderInfo = {
    name : string,
    link: string,
}


export const Header = ({title = null, linkList} : {title:(string | null), linkList:HeaderInfo[]}) =>{


    return(
        <header className="header">
            <h1 className="header__title">{title}</h1>
            <nav className="header__navbar">
                {(linkList.map((info)=>{
                    return <HeaderItem info={info} />
                }))}
            </nav>


        </header>
    )
}


export const HeaderItem = ({info} : {info:HeaderInfo}) =>{



    return(
        <Link className="link header__link" to={info.link}>
            {info.name}
        </Link>
    )
}