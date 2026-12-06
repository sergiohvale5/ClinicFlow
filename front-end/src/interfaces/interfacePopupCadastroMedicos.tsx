export interface TelaMedicos{
    onFecharCadastrosMedicos: () => void;
    onFecharPopupMedicos: () => void;
    onAbrirPopupMedicos: () => void;
    exibirNotificacao: (mensagem: string, tipo: "sucesso" | "alerta" | "erro") => void;
}