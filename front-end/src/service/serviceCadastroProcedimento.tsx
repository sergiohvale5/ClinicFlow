import type { DadosProcedimentoMedico } from "../types/typeProcedimentoMedico";

export const serviceCadastroProcedimento = async (id: number, dadosProcedimentoMedico: DadosProcedimentoMedico) => {
    try{
        const resposta = await fetch(`http://localhost:3000/procedimentos/${id}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dadosProcedimentoMedico)
        });

        if(!resposta.ok){
            const erro = await resposta.json();
            console.error(erro.message);
            throw new Error(erro.message);
        }

        const retorno = await resposta.json();

        return retorno;
    }catch(err){
        console.error(
            {
                message: "Erro ao cadastrar procedimento médico",
                error: err
            }
        )

        throw err;
    }
}