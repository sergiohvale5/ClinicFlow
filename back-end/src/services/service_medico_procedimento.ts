import { logger } from "../config/winstron";
import { repositorieMedicoProcedimento } from "../repositories/repositorie_medico_procedimento";

export const serviceMedicoProcedimento = async (medico_id: number, procedimento_id: number) => {
    try{
        const retornoQueryMedicoProcedimento = await repositorieMedicoProcedimento(
            medico_id,
            procedimento_id
        );

        if(!retornoQueryMedicoProcedimento){
            logger.warn("Vinculo entre medico e procedimento inválido");

            return {
                message: "Vínculo inválido"
            };
        }

        return {
            message: "Medico e procedimento cadastrados"
        }
    }catch(err){
        throw err;
    }
}