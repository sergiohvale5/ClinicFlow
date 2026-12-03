import { pool } from "../database/connection";

export const repositorieConsultarEspecialidade = async () => {
    try{
        const consultaEspecialidadeQuery = await pool.query(
            `
            SELECT * FROM especialidade;
            `
        );

        return consultaEspecialidadeQuery.rows;
    }catch(err){
        throw err;
    }
}