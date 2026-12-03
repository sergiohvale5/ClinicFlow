import "../../styles/medicos/popupCadastrarProcedimento.css";
import { IoClose } from "react-icons/io5";
import type { TelaMedicosProps } from "../../interfaces/interfacePopupCadastrarProcedimento";
import type { DadosEspecialidadeMedica } from "../../types/typeEspecialidadeMedica";
import { useState, useEffect } from "react";
import { serviceConsultarEspecialidade } from "../../service/serviceConsultarEspecialidades";
import { serviceCadastroProcedimento } from "../../service/serviceCadastroProcedimento";

function PopupCadastrarProcedimento({onFecharPopupCadastrarProcedimento, onAbrirPopupEspecialidadesProcedimentos, exibirNotificacao}: TelaMedicosProps){
    const [dadosEspecialidadeMedica, setDadosEspecialidadeMedica] = useState<DadosEspecialidadeMedica[]>([]);
    const [especialidadeMedicaId, setEspecialidadeMedicaId] = useState<string>("");
    const [nome, setNome] = useState<string>("");


    useEffect(() => {
        async function consultarEspecialidadeMedica() {
            try {
                const dados = await serviceConsultarEspecialidade();

                console.log("Retorno do service:", dados);
                console.log("Mensagem:", dados?.message);

                if (dados === "Dados de especialidade médica não encontrados") {
                    exibirNotificacao("Nenhuma especialidade médica foi cadastrada", "alerta");
                    return;
                }

                if (!Array.isArray(dados)) {
                    return;
                }

                setDadosEspecialidadeMedica(dados);

            } catch (err) {
                exibirNotificacao("Erro no servidor ao consultar dados de especialidade médica", "erro");
                console.error(err);
            }
        }

        consultarEspecialidadeMedica();
    }, [exibirNotificacao]);

    async function cadastroProcedimentoMedico(){
        try{
            switch(true){
                case !especialidadeMedicaId:
                    exibirNotificacao("Especialidade médica não selecionada", "alerta");
                    return;

                case !nome:
                    exibirNotificacao("Preenchimento do campo é obrigatório", "alerta");
                    return;
            }

            await serviceCadastroProcedimento(
                Number(especialidadeMedicaId),
                {
                    nome
                } 
            );

            setEspecialidadeMedicaId("");
            setNome("");

            exibirNotificacao("Procedimento médico cadastrado", "sucesso");

            onFecharPopupCadastrarProcedimento();
        }catch(err){
            exibirNotificacao("Erro no servidor ao cadastrar procedimento médico", "erro");

            throw err;
        }
    }
    
    return(
        <>
            <div className="sobreposicao_popup_cadastrar_procedimento">
                <div className="popup_cadastrar_procedimento">
                    <h3 className="titulo_cadastrar_procedimento">
                        Cadastrar procedimento

                        <button className="fechar_popup" onClick={onFecharPopupCadastrarProcedimento} aria-label="Fechar pop-up">
                            <IoClose />
                        </button>
                    </h3>

                    <div className="nome_input_select_procedimento">
                        <div className="nome_inpur_procedimento">
                            <span className="nome_procedimento">Nome</span>

                            <input type="text" className="input_procedimento" placeholder="Ex.: Us de tireoide"
                                value={nome}
                                onChange={(event) => setNome(event.target.value)}
                            />
                        </div>

                        <div className="nome_select_procedimento">
                            <span className="nome_procedimento">Especialidade</span>

                            <select 
                                className="select_procedimento"
                                value={especialidadeMedicaId}
                                onChange={(event) => setEspecialidadeMedicaId(event.target.value)}
                            >
                                <option value="">Selecione uma especialidade</option>

                                {dadosEspecialidadeMedica.map((especialidadeMedica) => (
                                    <option 
                                        key={especialidadeMedica.id} 
                                        value={especialidadeMedica.id}
                                    >
                                        {especialidadeMedica.nome}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="calcelar_salvar_popup">
                            <button className="cancelar_popup" onClick={() => {onFecharPopupCadastrarProcedimento(); onAbrirPopupEspecialidadesProcedimentos()}}>
                                Cancelar
                            </button>

                            <button className="salvar_popup" onClick={cadastroProcedimentoMedico}>
                                Salvar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PopupCadastrarProcedimento;