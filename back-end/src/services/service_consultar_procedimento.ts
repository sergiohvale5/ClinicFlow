import { repositorieConsultarProcedimento } from "../repositories/repositorie_consultar_procedimento";
import { logger } from "../config/winstron";

export const serviceConsultarProcedimento = async (especialidade_id: number) => {
    try{
        const retornoQueryConsultaProcedimento = await repositorieConsultarProcedimento(especialidade_id);

        if(retornoQueryConsultaProcedimento.length === 0){
            logger.warn("Dados de procedimento médica não encontrados");
            
            return {
                message: "Dados de procedimento médica não encontrados"
            }
        }

        return retornoQueryConsultaProcedimento;
    }catch(err){
        throw err;
    }
}