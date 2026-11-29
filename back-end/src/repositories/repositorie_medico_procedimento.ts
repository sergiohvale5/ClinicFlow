import { pool } from "../database/connection";

export const repositorieMedicoProcedimento = async (medico_id: number, procedimento_id: number) => {
    try{
        const createEspecialidadeMedicaQuery = await pool.query(
            `   
                INSERT INTO medico_procedimento (medico_id, procedimento_id)
                SELECT medico.id, procedimento.id FROM medico
                INNER JOIN procedimento
                ON procedimento.especialidade_id = medico.especialidade_id
                WHERE medico.id = $1
                AND procedimento.id = $2
                RETURNING medico_id, procedimento_id
            `, [
                medico_id,
                procedimento_id
            ]
        );

        return createEspecialidadeMedicaQuery.rows[0];
    }catch(err){
        throw err;
    }
}