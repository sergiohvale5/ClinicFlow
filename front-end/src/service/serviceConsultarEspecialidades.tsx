export const serviceConsultarEspecialidade = async () => {
    try{
        const resposta = await fetch(`http://localhost:3000/especialidades`);

        if(!resposta.ok){
            const erro = await resposta.json();
            console.log(erro.message);
            return erro.message;
        }

        const retorno = await resposta.json();

        return retorno;
    }catch(err){
        console.log("Erro aoconsultar dados de especialidade médica", {
            error: err
        });

        throw err;
    }
}