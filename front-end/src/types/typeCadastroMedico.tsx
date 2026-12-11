export type FormaAtendimento = "Normal" | "Por hora";

export type DadosCadastroMedico = {
    nome: string;
    crm: string;
    valor_consulta: number;
    forma_atendimento: FormaAtendimento;
    data_atendimento: string;
    hora_inicio: string;
    hora_fim?: string;
};