import type { Request, Response } from "express";
import { logger } from "../config/winstron";
import { serviceConsultarEspecialidade } from "../services/service_consultar_especialidade";


export const controllerConsultarEspecialidade = async (req: Request, res: Response) => {
    try{
        logger.info("Iniciando processo de consulta dos dados das especialidades médicas...");

        const resposta = await serviceConsultarEspecialidade();

        if(!Array.isArray(resposta)){
            if(resposta.message === "Dados de especialidade médica não encontrados") {
                return res.status(404).json({
                    message: resposta.message
                });
            }
        }

        logger.info("Dados consultados");

        return res.status(200).json(
            resposta
        )
    }catch(err){
        logger.error("Erro no servidor ao consultar dados das especialidades médicas", {
            error: err
        });

        return res.status(500).json(
            {
                message: "Erro no servidor ao requisitar consulta dos dados das especialidades médicas"
            }
        )
    }
}