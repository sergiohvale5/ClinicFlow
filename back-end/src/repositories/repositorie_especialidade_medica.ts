import { pool } from "../database/connection";

export const repositorieEspecialidadeMedica = async (nome: string) => {
    try{
        const createEspecialidadeQuery = await pool.query(
            `
                INSERT INTO especialidade(nome)
                VALUES($1)
                RETURNING id, nome, ativo
            `, [
                nome
            ]
        );

        return createEspecialidadeQuery.rows[0];
    }catch(err){
        throw err;
    }
}   