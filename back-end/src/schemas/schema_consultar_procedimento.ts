import z from "zod";

export const schemaConsultarMedico = z.object(
    {
        especialidade_id: z.number().int().positive()
    }
)