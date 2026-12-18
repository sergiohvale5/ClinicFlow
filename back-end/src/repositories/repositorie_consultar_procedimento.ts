import { pool } from "../database/connection";

export const repositorieConsultarProcedimento = async (especialidade_id: number) => {
    try{
        const consultarProcedimentoQuery = await pool.query(
            `
            SELECT * FROM procedimento WHERE especialidade_id = $1;
            `, [
                especialidade_id
            ]
        );

        return consultarProcedimentoQuery.rows;
    }catch(err){
        throw err;
    }
}