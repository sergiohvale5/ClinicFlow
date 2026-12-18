import type { Request, Response } from "express";
import { logger } from "../config/winstron";
import { serviceMedicoProcedimento } from "../services/service_medico_procedimento";

export const controllerMedicoProcedimento = async (req: Request, res: Response) => {
    try{
        logger.info("Iniciando processo de envio dos dados do médico e procedimento ao banco de dados...");

        const {
            medico_id,
            procedimento_id
        } = req.params;

        const resposta = await serviceMedicoProcedimento(
            Number(medico_id),
            Number(procedimento_id)
        );

        if(resposta.message === "Vínculo inválido"){
            return res.status(400).json(
                {
                    message: "Médico ou procedimento não encontrado, ou procedimento de outra especialidade"
                }
            )
        }

        logger.info("Dados enviados");

        return res.status(201).json(
            resposta
        )
    }catch(err: any){
        logger.error("Erro ao enviar dados do cadastro medico e procedimento ao banco de dados", {
            error: err
        });

        return res.status(500).json(
            {
                message: "Erro de servidor ao cadastrar dados do medico e procedimento no banco de dados"
            }
        )
    }
}