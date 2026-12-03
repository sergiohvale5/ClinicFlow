import { repositorieConsultarEspecialidade } from "../repositories/repositorie_consultar_especialidade";
import { logger } from "../config/winstron";

export const serviceConsultarEspecialidade = async () => {
    try{
        const retornoQueryConsultaEspecialidade = await repositorieConsultarEspecialidade();

        if(retornoQueryConsultaEspecialidade.length === 0){
            logger.warn("Dados de especialidade médica não encontrados");

            return {
                message: "Dados de especialidade médica não encontrados"
            }
        }

        return retornoQueryConsultaEspecialidade;
    }catch(err){
        throw err;
    }
}