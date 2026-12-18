export const serviceConsultarProcedimento = async (especialidade_id: number) => {
    try{
        const resposta = await fetch(`http://localhost:3000/procedimentos/${especialidade_id}`);

        if(!resposta.ok){
            const erro = await resposta.json();
            console.log(erro.message);
            return erro.message;
        }

        const retorno = await resposta.json();

        return retorno;
    }catch(err){
        console.log("Erro aoconsultar dados do procedimento médico", {
            error: err
        });

        throw err;
    }
}