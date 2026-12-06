import "../../styles/medicos/popupCadastroMedicos.css";
import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { TelaMedicos } from "../../interfaces/interfacePopupCadastroMedicos";
import type { DadosEspecialidadeMedica } from "../../types/typeEspecialidadeMedica";
import type { DadosConsultarProcedimentoMedico } from "../../types/typeConsultarProcedimentoMedico";
import { serviceConsultarEspecialidade } from "../../service/serviceConsultarEspecialidades";
import { serviceConsultarProcedimento } from "../../service/serviceConsultarProcedimento";

function PopupCadastroMedicos({onFecharCadastrosMedicos, onFecharPopupMedicos, onAbrirPopupMedicos, exibirNotificacao}: TelaMedicos){
    const [dadosEspecialidadeMedica, setDadosEspecialidadeMedica] = useState<DadosEspecialidadeMedica[]>([]);
    const [dadosProcedimentoMedico, setDadosProcedimentoMedico] = useState<DadosConsultarProcedimentoMedico[]>([]);
    const [formaAtendimento, setFormaAtendimento] = useState<string>("");

    useEffect(() => {
        async function consultarEspecialidadeMedica(){
            try{
                const dados = await serviceConsultarEspecialidade();

                if(dados === "Dados de especialidade médica não encontrados"){
                    exibirNotificacao("Nenhuma especialidade médica foi cadastrada", "alerta");
                    return;
                }

                if (!Array.isArray(dados)) {
                    return;
                }

                setDadosEspecialidadeMedica(dados);
            }catch(err){
                exibirNotificacao("Erro no servidor ao consultar dados de especialidade médica", "erro");
                console.error(err);
            }
        }

        consultarEspecialidadeMedica();
    }, [exibirNotificacao]);

    useEffect(() => {
        try{
            async function consultarProcedimentoMedico() {
                const dados = await serviceConsultarProcedimento();

                if(dados === "Dados de procedimento médica não encontrados"){
                    exibirNotificacao("Nenhuma procedimento médico foi cadastrada", "alerta");
                    return;
                }

                if (!Array.isArray(dados)) {
                    return;
                }

                setDadosProcedimentoMedico(dados);
            }

            consultarProcedimentoMedico();
        }catch(err){
            exibirNotificacao("Erro no servidor ao consultar dados do procedimento médico", "erro");
            console.error(err);
        }
    }, [exibirNotificacao]);

    return(
        <>
            <div className="sobreposicao_cadastro_medicos">
                <div className="tela_cadastro_medicos">
                    <h2 className="texto_cadastrar_medicos">
                        Cadastrar Médicos

                        <button className="fechar_popup" onClick={() => {onFecharCadastrosMedicos(); onFecharPopupMedicos()}} aria-label="Fechar pop-up">
                            <IoClose />
                        </button>
                    </h2>

                    <div className="inpust_cadastros">
                        <span className="texto">Nome</span>

                        <input type="text" className="input"/>
                    </div>

                    <div className="dados_profissionais">
                        <div className="inpust_cadastros">
                            <span className="texto">CRM</span>

                            <input type="text" className="input"/>
                        </div>

                        <div className="inpust_cadastros">
                            <span className="texto">Especialidade</span>

                            <select className="input">
                                <option value="">Selecione uma especialidade</option>

                                {
                                    dadosEspecialidadeMedica.map((especialidadeMedica) => {
                                        return(
                                            
                                            <option key={especialidadeMedica.id} value={especialidadeMedica.id}>{especialidadeMedica.nome}</option>
                                            
                                        )
                                    })
                                }
                            </select>

                            <span className="nova_especialidade">+ Nova especialidade</span>
                        </div>
                    </div>

                    <div className="dados_profissionais">
                        <div className="inpust_cadastros">
                            <span className="texto">Valor da consulta(R$)</span>

                            <input type="text" className="input"/>
                        </div>

                        <div className="inpust_cadastros">
                            <span className="texto">Forma de atendimento</span>

                            <select className="select"
                                value={formaAtendimento}

                                onChange={event => setFormaAtendimento(event.target.value)}
                            >
                                <option value="Normal">Normal</option>
                                <option value="Por hora">Por hora</option>
                            </select>
                        </div>
                    </div>

                    <div className="dados_profissionais">
                        <div className="inpust_cadastros">
                            <span className="texto">Data de atendimento</span>

                            <input type="date" className="input"/>
                        </div>

                        <div className="inpust_cadastros">
                            <span className="texto">Horário de atendimento</span>

                            <input type="time" className="input"/>
                        </div>
                    </div>

                    {
                        formaAtendimento === "Por hora" && (
                            <div className="dados_profissionais">
                                <div className="inpust_cadastros">
                                    <span className="texto">Término do atendimento</span>

                                    <input type="time" className="input_termino_atendimento" />
                                </div>
                            </div>
                        )
                    }

                    <div className="procedimentos_checkbox">
                        <div className="procedimentos">
                            <span className="texto">Procedimentos realizados</span>

                            <span className="novo_procedimento">+ Novo procedimento</span>
                        </div>
                        
                        {
                            dadosProcedimentoMedico.map((procedimentoMedico) => (
                                <div className="checkbox" key={procedimentoMedico.id}>
                                    <input type="checkbox" value={procedimentoMedico.id} />
                        
                                    <label>{procedimentoMedico.nome}</label>
                                </div>
                            ))                                     
                        } 
                    </div>

                    <div className="cancelar_salvar">
                        <button className="cancelar" onClick={() => {onFecharCadastrosMedicos(); onAbrirPopupMedicos()}}>Cancelar</button>

                        <button className="salvar" onClick={() => {onFecharCadastrosMedicos(); onFecharPopupMedicos()}}>Salvar</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default PopupCadastroMedicos;