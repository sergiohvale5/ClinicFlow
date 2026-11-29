export interface TelaMedicosProps {
    onFecharPopupCadastrarEspecialidades: () => void;
    onAbrirPopupEspecialidadesProcedimentos: () => void;
    exibirNotificacao: (mensagem: string, tipo: "sucesso" | "alerta" | "erro") => void;
}