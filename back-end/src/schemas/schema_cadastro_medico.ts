import z from "zod";

const hora = z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato inválido (use HH:MM)");

export const shemaCadastroMedico = z.object(
    {
        nome: z.string().min(1, "O nome é obrigatório"),
        crm: z.string().min(1, "O CRM é obrigatório"),
        especialidade_id: z.number().int().positive(),
        valor_consulta: z.number().positive(),
        forma_atendimento: z.enum(["Normal", "Por hora"]),
        data_atendimento: z.coerce.date(), 
        hora_inicio: hora,
        hora_fim: hora.optional(),
    }
).superRefine((dados, ctx) => {
    if(dados.forma_atendimento === "Por hora"){
        if(!dados.hora_fim){
            ctx.addIssue(
                {
                    code: "custom",
                    path:["hora_fim"],
                    message: "Informe o horário final"
                }
            );
        }else if(dados.hora_fim <= dados.hora_inicio) {
            ctx.addIssue({
                code: "custom",
                path: ["hora_fim"],
                message: "O horário final deve ser maior que o inicial",
            });
        }
    }
})