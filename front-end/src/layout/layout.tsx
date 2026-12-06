import { useState, useCallback } from "react";
import TelaMenu from "../components/menu/telaMenu";
import { Outlet } from "react-router-dom";
import PopupMedicos from "../components/medicos/popupMedicos";
import PopupCadastroMedicos from "../components/medicos/popupCadastroMedicos";
import PopupEspecialidadesProcedimentos from "../components/medicos/popupEspecialidadesProcedimentos";
import PopupCadastrarEspecialidades from "../components/medicos/popupCadastrarEspecialidade";
import PopupCadastrarProcedimento from "../components/medicos/popupCadastrarProcedimento";
import PupupEditarEspecialidade from "../components/medicos/popupEditarEspecialidade";
import PopupEditarProcedimentos from "../components/medicos/popupEditarProcedimentos";
import TelaPacientes from "../components/pacientes/telaPacientes";
import ExibirNotificacao from "../components/notificacoes/notificacao";

function Layouts() {
    {
        /** Médicos */
    }
    const [popupMedicos, setPopupMedicos] = useState<boolean>(false);
    const [popupCadastrosMedicos, setPopupCadastrosMedicos] = useState<boolean>(false);
    const [popupEspecialidadesProcedimentos, setPopupEspecialidadesProcedimentos] = useState<boolean>(false);
    const [popupCadastrarEspecialidades, setPopupCadastrarEspecialidades] = useState<boolean>(false);
    const [popupCadastrarProcedimento, setPopupCadastrarProcedimento] = useState<boolean>(false);
    const [pupupEditarEspecialidade, setPupupEditarEspecialidade] = useState<boolean>(false);
    const [popupEditarProcedimentos, setPopupEditarProcedimentos] = useState<boolean>(false);
    const [mensagem, setMensagem] = useState<string>("");
    const [tipoNotificacao, setTipoNotificacao] = useState<"sucesso" | "alerta" | "erro">("sucesso");

    {
        /** Pacientes */
    }
    const [popupPacientes, setPopupPacientes] = useState<boolean>(false);

    const exibirNotificacao = useCallback((
        messagem: string,
        tipo: "sucesso" | "alerta" | "erro"
    ) => {
        setMensagem(messagem);
        setTipoNotificacao(tipo);

        setTimeout(() => {
            setMensagem("");
        }, 3000);
    }, []);

    return (
        <>
            {mensagem && (
                <ExibirNotificacao
                    messagem={mensagem}
                    tipo={tipoNotificacao}
                />
            )}

            <TelaMenu 
                onAbrirPopupMedicos={() => setPopupMedicos(true)}
                onAbrirPopupPacientes={() => setPopupPacientes(true)}
            />

            <Outlet 
                context={
                    {
                        onAbrirPopupEspecialidadesProcedimentos: () => setPopupEspecialidadesProcedimentos(true), 
                        onAbrirCadastrosMedicos: () => setPopupCadastrosMedicos(true)
                    }
                }
            />

            {
                /** Médicos */
            }

            {popupMedicos && (
                <PopupMedicos 
                    onFecharPopupMedicos={() => setPopupMedicos(false)}
                    onAbrirCadastrosMedicos={() => setPopupCadastrosMedicos(true)}
                    onAbrirPopupEspecialidadesProcedimentos={() => setPopupEspecialidadesProcedimentos(true)}
                />
            )}

            {popupCadastrosMedicos && 
                <PopupCadastroMedicos 
                    onFecharCadastrosMedicos={() => setPopupCadastrosMedicos(false)}
                    onFecharPopupMedicos={() => setPopupMedicos(false)}
                    onAbrirPopupMedicos={() => setPopupMedicos(true)}
                    exibirNotificacao={exibirNotificacao}
                />
            }

            {
                popupEspecialidadesProcedimentos && (
                    <PopupEspecialidadesProcedimentos 
                        onFecharPopupEspecialidadesProcedimentos={() => setPopupEspecialidadesProcedimentos(false)}
                        onAbrirPopupMedicos={() => setPopupMedicos(true)}
                        onAbrirPopupCadastrarEspecialidades={() => setPopupCadastrarEspecialidades(true)}
                        onAbrirPopupCadastrarProcedimento={() => setPopupCadastrarProcedimento(true)}
                        onAbrirPupupEditarEspecialidade={() => setPupupEditarEspecialidade(true)}
                        onAbrirPopupEditarProcedimentos={() => setPopupEditarProcedimentos(true)}
                    />
                )
            }

            {
                popupCadastrarEspecialidades && (
                    <PopupCadastrarEspecialidades
                        onFecharPopupCadastrarEspecialidades={() => setPopupCadastrarEspecialidades(false)}
                        onAbrirPopupEspecialidadesProcedimentos={() => setPopupEspecialidadesProcedimentos(true)}
                        exibirNotificacao={exibirNotificacao}
                    />
                )
            }

            {
                popupCadastrarProcedimento && (
                    <PopupCadastrarProcedimento 
                        onFecharPopupCadastrarProcedimento={() => setPopupCadastrarProcedimento(false)}
                        onAbrirPopupEspecialidadesProcedimentos={() => setPopupEspecialidadesProcedimentos(true)}
                        exibirNotificacao={exibirNotificacao}
                    />
                )    
            }

            {
                pupupEditarEspecialidade && (
                    <PupupEditarEspecialidade 
                        onFecharPupupEditarEspecialidade={() => setPupupEditarEspecialidade(false)}
                        onAbrirPopupEspecialidadesProcedimentos={() => setPopupEspecialidadesProcedimentos(true)}
                    />
                )
            }

            {
                popupEditarProcedimentos && (
                    <PopupEditarProcedimentos 
                        onFecharPopupEditarProcedimentos={() => setPopupEditarProcedimentos(false)}
                        onAbrirPopupEspecialidadesProcedimentos={() => setPopupEspecialidadesProcedimentos(true)}
                    />
                )
            }

            {
                /** Pacientes */
            }
            
            {
                popupPacientes && (
                    <TelaPacientes 
                        onFecharPopupPacientes={() => setPopupPacientes(false)}
                    />
                )
            }
        </>
    );
}

export default Layouts;