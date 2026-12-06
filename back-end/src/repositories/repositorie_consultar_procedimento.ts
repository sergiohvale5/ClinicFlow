import { pool } from "../database/connection";

export const repositorieConsultarProcedimento = async () => {
    try{
        const consultarProcedimentoQuery = await pool.query(
            `
            SELECT * FROM procedimento;
            `
        );

        return consultarProcedimentoQuery.rows;
    }catch(err){
        throw err;
    }
}