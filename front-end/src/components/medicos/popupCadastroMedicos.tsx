import "../../styles/medicos/popupCadastroMedicos.css";
import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { TelaMedicos } from "../../interfaces/interfacePopupCadastroMedicos";
import type { DadosEspecialidade } from "../../types/typeEspecialidade";
import type { DadosConsultarProcedimentoMedico } from "../../types/typeConsultarProcedimentoMedico";
import type { FormaAtendimento } from "../../types/typeCadastroMedico";
import { serviceConsultarEspecialidade } from "../../service/serviceConsultarEspecialidades";
import { serviceConsultarProcedimento } from "../../service/serviceConsultarProcedimento";
import { serviceCadastroMedico } from "../../service/serviceCadastroMedico";
import { serviceMedicoProcedimento } from "../../service/serviceMedicoProcedimento";

function PopupCadastroMedicos({onFecharCadastrosMedicos, onFecharPopupMedicos, onAbrirPopupMedicos, exibirNotificacao}: TelaMedicos){
    const [dadosEspecialidadeMedica, setDadosEspecialidadeMedica] = useState<DadosEspecialidade[]>([]);
    const [dadosProcedimentoMedico, setDadosProcedimentoMedico] = useState<DadosConsultarProcedimentoMedico[]>([]);
    const [nome, setNome] = useState<string>("");
    const [crm, setCrm] = useState<string>("");
    const [especialidadeId, setEspecialidadeId] = useState<string>("");
    const [valor_consulta, setValorConsulta] = useState<string>("");
    const [forma_atendimento, setFormaAtendimento] = useState<FormaAtendimento>("Normal");
    const [data_atendimento, setDataAtendimento] = useState<string>("");
    const [hora_inicio, setHorarioInicio] = useState<string>("");
    const [hora_fim, setHorarioFim] = useState<string>("");
    const [procedimentoId, setProcedimentoId] = useState<string[]>([]);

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
                const dados = await serviceConsultarProcedimento(
                    Number(
                        especialidadeId
                    )
                );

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
    }, [exibirNotificacao, especialidadeId]);

    const alternarProcedimento = (id: string) => {
        setProcedimentoId((atual) => 
            atual.includes(id) ? atual.filter((item) => item !== id) : [...atual, id] 
        )
    }

    async function cadastroMedico(){
        try{
            switch(true){
                case !nome:
                    exibirNotificacao("Preechimento do nome é obrigatório", "alerta");
                    return;
                case !crm:
                    exibirNotificacao("Preenchimento da CRM é obrigatório", "alerta");
                    return;
                case !especialidadeId:
                    exibirNotificacao("Selecione a especialidade médica", "alerta");
                    return;
                case !valor_consulta:
                    exibirNotificacao("Preechimento do valor da consulta é obrigatório", "alerta");
                    return;
                case !data_atendimento:
                    exibirNotificacao("Informe a data do atendimento", "alerta");
                    return;
                case !hora_inicio:
                    exibirNotificacao("Informe o horário do atendimento", "alerta");
                    return;
                case forma_atendimento === "Por hora" && !hora_fim:
                    exibirNotificacao("Informe o término do atendimento", "alerta");
                    return;
                case forma_atendimento === "Por hora" && hora_fim <= hora_inicio:
                    exibirNotificacao("O término deve ser maior que o horário de início", "alerta");
                    return;
                case procedimentoId.length === 0:
                    exibirNotificacao("Selecione o procedimento médico", "alerta");
                    return
            }

            const medico = await serviceCadastroMedico(
                Number(especialidadeId),
                {
                    nome,
                    crm,
                    valor_consulta: Number(valor_consulta.replace(",", ".")),
                    forma_atendimento: forma_atendimento,
                    data_atendimento: data_atendimento,
                    hora_inicio: hora_inicio,
                    hora_fim: forma_atendimento === "Por hora" ? hora_fim : undefined,
                }
            );

            for(const idProcedimento of procedimentoId){
                const medicoProcedimento = await serviceMedicoProcedimento(medico.id, Number(idProcedimento));

                if(medicoProcedimento.message === "Médico ou procedimento não encontrado, ou procedimento de outra especialidade"){
                    exibirNotificacao(medicoProcedimento.message, "alerta");
                    return;
                }
            }

            setNome("");
            setCrm("");
            setEspecialidadeId("");
            setValorConsulta("");
            setFormaAtendimento("Normal");
            setDataAtendimento("");
            setHorarioInicio("");
            setHorarioFim("");

            exibirNotificacao("Médico cadastrado", "sucesso");

            onFecharCadastrosMedicos(); 
            onFecharPopupMedicos()
        }catch(err: unknown){
            if(err instanceof Error && err.message === "Médico já cadastrado"){
                exibirNotificacao("Médico já está cadastrado", "alerta");
                return;
            }

            exibirNotificacao("Erro no servidor ao realizar cadastro médico", "erro");

            throw err;
        }
    }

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

                        <input type="text" className="input"
                            value={nome}
                            onChange={(event) => setNome(event.target.value)}
                        />
                    </div>

                    <div className="dados_profissionais">
                        <div className="inpust_cadastros">
                            <span className="texto">CRM</span>

                            <input type="text" className="input"
                                value={crm}
                                onChange={(event) => setCrm(event.target.value)}
                            />
                        </div>

                        <div className="inpust_cadastros">
                            <span className="texto">Especialidade</span>

                            <select className="input"
                                value={especialidadeId}
                                onChange={(event) => setEspecialidadeId(event.target.value)}
                            >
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

                            <input type="text" className="input"
                                value={valor_consulta}
                                onChange={(event) => setValorConsulta(event.target.value)}
                            />
                        </div>

                        <div className="inpust_cadastros">
                            <span className="texto">Forma de atendimento</span>

                            <select className="select"
                                value={forma_atendimento}
                                onChange={(event) => {
                                    const valor = event.target.value as FormaAtendimento;
                                    setFormaAtendimento(valor);

                                    if (valor === "Normal") {
                                        setHorarioFim("");
                                    }
                                }}
                            >
                                <option value="Normal">Normal</option>
                                <option value="Por hora">Por hora</option>
                            </select>
                        </div>
                    </div>

                    <div className="dados_profissionais">
                        <div className="inpust_cadastros">
                            <span className="texto">Data de atendimento</span>

                            <input type="date" className="input"
                                value={data_atendimento}
                                onChange={(event) => setDataAtendimento(event.target.value)}
                            />
                        </div>

                        <div className="inpust_cadastros">
                            <span className="texto">Horário de atendimento</span>

                            <input type="time" className="input"
                                value={hora_inicio}
                                onChange={(event) => setHorarioInicio(event.target.value)}
                            />
                        </div>
                    </div>

                    {
                        forma_atendimento === "Por hora" && (
                            <div className="dados_profissionais">
                                <div className="inpust_cadastros">
                                    <span className="texto">Término do atendimento</span>

                                    <input type="time" className="input_termino_atendimento" 
                                        value={hora_fim}
                                        onChange={(event) => setHorarioFim(event.target.value)}
                                    />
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
                                    <input type="checkbox" 
                                        value={procedimentoMedico.id}
                                        checked={procedimentoId.includes(String(procedimentoMedico.id))}
                                        onChange={() => alternarProcedimento(String(procedimentoMedico.id))}
                                    />
                        
                                    <label>{procedimentoMedico.nome}</label>
                                </div>
                            ))                                     
                        } 
                    </div>

                    <div className="cancelar_salvar">
                        <button className="cancelar" onClick={() => {onFecharCadastrosMedicos(); onAbrirPopupMedicos()}}>Cancelar</button>

                        <button className="salvar" onClick={cadastroMedico}>Salvar</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default PopupCadastroMedicos;