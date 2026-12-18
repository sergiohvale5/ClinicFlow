import type { Request, Response } from "express";
import { logger } from "../config/winstron";
import { serviceConsultarProcedimento } from "../services/service_consultar_procedimento";

export const controllerConsultarProcedimento = async (req: Request, res: Response) => {
    try{
        logger.info("Iniciando processo de consulta dos dados dos procedimentos médicos...");

        const {
            especialidade_id
        } = req.params;

        const resposta = await serviceConsultarProcedimento(
            Number(especialidade_id)
        );

        if(!Array.isArray(resposta)){
            if(resposta.message === "Dados de procedimento médica não encontrados"){
                return res.status(404).json(
                    {
                        message: resposta.message
                    }
                );
            }
        }

        logger.info("Dados consultados");

        return res.status(200).json(
            resposta
        )
    }catch(err){
        logger.error("Erro no servidor ao consultar dados do procedimentos médicos", {
            error: err
        });

        return res.status(500).json(
            {
                message: "Erro no servidor ao requisitar consulta dos dados dos procedimentos médicos"
            }
        )
    }
}