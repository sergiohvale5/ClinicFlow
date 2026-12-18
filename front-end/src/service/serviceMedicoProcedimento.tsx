export const serviceMedicoProcedimento = async (medico_id: number, procedimento_id: number) => {
    try{
        const resposta = await fetch(`http://localhost:3000/medicos_procedimentos/${medico_id}/${procedimento_id}`, {
            method: "POST"
        });

        if(!resposta.ok){
            const erro = await resposta.json();
            console.log(erro);
            return erro;
        }

        const retorno = await resposta.json();

        return retorno;
    }catch(err){
        console.error("Erro no servidor ao cadastrar medico e procedimento", {
            error: err
        });

        throw err;
    }
}