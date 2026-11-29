import z from "zod";

export const schemaMedicoProcedimento = z.object(
    {
        medico_id: z.coerce.number().int().positive(),
        procedimento_id: z.coerce.number().int().positive(),
    }
)