import type { DadosCadastroMedico } from "../types/typeCadastroMedico";

export const serviceCadastroMedico = async (especialidade_id: number, dadosCadastroMedico: DadosCadastroMedico) => {
    try{
        const resposta = await fetch(`http://localhost:3000/medicos/${especialidade_id}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dadosCadastroMedico)
        });

        if(!resposta.ok){
            const erro = await resposta.json();
            console.log(erro);
            throw new Error(erro);
        }

        const retorno = await resposta.json();

        return retorno;
    }catch(err){
        console.error("Erro ao realizar cadastro médico", {
            error: err
        });

        throw err;
    }
}