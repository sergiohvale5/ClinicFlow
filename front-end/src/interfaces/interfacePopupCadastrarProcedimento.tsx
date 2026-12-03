export interface TelaMedicosProps {
    onFecharPopupCadastrarProcedimento: () => void;
    onAbrirPopupEspecialidadesProcedimentos: () => void;
    exibirNotificacao: (mensagem: string, tipo: "sucesso" | "alerta" | "erro") => void;
}