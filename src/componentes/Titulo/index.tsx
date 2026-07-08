import { ReactElement } from "react";

type TituloProps = {
    nome: String,
    children?: ReactElement   
}

const Titulo = ({children, nome}: TituloProps): ReactElement => {
    return(
        <div className="mb-4 text-lg font-semibold text-slate-800">
            {children}
            <span>{nome}</span>
        </div>
    )
}

export default Titulo;