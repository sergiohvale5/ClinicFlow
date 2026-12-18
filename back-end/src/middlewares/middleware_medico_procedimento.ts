import type { Request, Response, NextFunction } from "express";
import { logger } from "../config/winstron";
import { schemaMedicoProcedimento } from "../schemas/shema_medico_procedimento";

export const middlewareMedicoProcedimento = (req: Request, res: Response, next: NextFunction) => {
    logger.info("Iniciando validação do dados do cadastro medico e procedimento...")

    const {
        medico_id,
        procedimento_id
    } = req.params;

    const dadosMedicoProcedimento = schemaMedicoProcedimento.safeParse(
        {
            medico_id: Number(medico_id),
            procedimento_id: Number(procedimento_id)
        }
    );

    if(!dadosMedicoProcedimento.success){
        logger.error("Dados do cadastro medico e procedimento inválidos", {
            error: dadosMedicoProcedimento.error.format()
        });

        return res.status(400).json(
            {
                message: "Requisição de cadastro dos dados medico e procedimento inválidos"
            }
        )
    }

    logger.info("Dados válidos");

    next();
}