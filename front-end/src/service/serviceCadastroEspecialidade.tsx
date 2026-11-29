import type { DadosEspecialidadeMedica } from "../types/typeEspecialidadeMedica";

export const serviceCadastroEspecialidade = async (dadosEspecialidadeMedica: DadosEspecialidadeMedica) => {
    try{
        const resposta = await fetch("http://localhost:3000/especialidades", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dadosEspecialidadeMedica)
        });

        if(!resposta.ok){
            const error = await resposta.json();
            console.error(error.message);
            throw new Error(error.message);
        }

        const retorno = await resposta.json();

        return retorno;
    }catch(err){
        console.error(
            {
                message: "Erro ao cadastrar especialidade médica",
                error: err
            }
        );

        throw err;
    }
}