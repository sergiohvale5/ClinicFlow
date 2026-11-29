import "../../styles/notificacoes/notificacao.css"
import type { Notificacao } from "../../types/typeNotificacao"

function ExibirNotificacao({messagem, tipo}: Notificacao){
    return(
        <>
            {
                messagem && (
                    <div className={`notificacao_${tipo}`}>
                        {messagem}
                    </div>
                )
            }
        </>
    )
}

export default ExibirNotificacao;