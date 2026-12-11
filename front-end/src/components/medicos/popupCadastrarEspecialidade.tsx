import "../../styles/medicos/popupCadastrarEspecialidades.css";
import { IoClose } from "react-icons/io5";
import type { TelaMedicosProps } from "../../interfaces/interfacePopupCadastrarEspecialidade";
import { useState } from "react";
import { serviceCadastroEspecialidade } from "../../service/serviceCadastroEspecialidade";

function PopupCadastrarEspecialidades({onFecharPopupCadastrarEspecialidades, onAbrirPopupEspecialidadesProcedimentos, exibirNotificacao}: TelaMedicosProps){
    const [nome, setNome] = useState<string>("");

    async function registrarEspecialidadeMedica() {
        try{
            if(!nome){
                exibirNotificacao("Preechimento do campo é obrigatório", "alerta")

                return;
            }
            
            await serviceCadastroEspecialidade(
                {
                    nome
                }
            );

            setNome("");

            exibirNotificacao("Especialidade médica cadastrada", "sucesso");

            onFecharPopupCadastrarEspecialidades();
        }catch(err: unknown){
            if (err instanceof Error && err.message === "Especialidade médica já cadastrada") {
                exibirNotificacao("Especialidade médica já está cadastrada", "alerta")

                return;
            }

            exibirNotificacao("Erro no servidor ao cadastrar especialidade médica", "erro")

            throw err;
        }
    }

    return(
        <>
            <div className="sobreposicao_popup_cadastrar_especialidades">
                <div className="popup_cadastrar_especialidades">
                    <h3 className="titulo_cadastrar_especialidade">
                        Cadastrar especialidade

                        <button className="fechar_popup" onClick={onFecharPopupCadastrarEspecialidades} aria-label="Fechar pop-up">
                            <IoClose />
                        </button>
                    </h3>

                    <div className="nome_input_especialidade">
                        <span className="nome_especialidade">Nome</span>

                        <input type="text" placeholder="Ex.: Pediatria" className="input_especialidade"
                            value={nome}

                            onChange={(event) => setNome(event.target.value)}
                        />
                    </div>

                    <div className="calcelar_salvar_popup">
                        <button className="cancelar_popup" onClick={() => {onFecharPopupCadastrarEspecialidades(); onAbrirPopupEspecialidadesProcedimentos()}}>
                            Cancelar
                        </button>

                        <button className="salvar_popup" onClick={() => {registrarEspecialidadeMedica()}}>
                            Salvar
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PopupCadastrarEspecialidades;