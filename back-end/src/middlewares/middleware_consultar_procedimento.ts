import type { Request, Response, NextFunction } from "express";
import { logger } from "../config/winstron";
import { schemaConsultarMedico } from "../schemas/schema_consultar_procedimento";

export const middlewareConsultarProcedimento = (req: Request, res: Response, next: NextFunction) => {
    logger.info("Iniciando validação do parâmetro da requisição do procedimento...");

    const {
        especialidade_id
    } = req.params;

    const dadosConsultaProcedimento = schemaConsultarMedico.safeParse(
        {
            especialidade_id: Number(especialidade_id)
        }
    );

    if(!dadosConsultaProcedimento.success){
        logger.warn("Parâmetro da requisição inválido", 
            {
                error: dadosConsultaProcedimento.error.format()
            }
        );

        return res.status(400).json(
            {
                message: "Parâmetro da requisição inválido"
            }
        );
    }

    logger.info("Parâmetro da requisição válido");

    next();
}