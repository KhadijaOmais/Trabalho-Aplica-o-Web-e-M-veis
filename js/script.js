// FUNCAO CRIADA PARA VALIDAR ELEMENTOS DO FORMULARIO
function validarFormulario(){
    // VINCULANDO ELEMENTOS DO FORMULARIO HTML PARA O JAVASCRIPT
    let Nome = document.getElementById('nome').value;
    let Email = document.getElementById('email').value;
    let Msg = document.getElementById('msg').value;

    // CONDICAO PARA VALIDAR QUE OS ELEMENTOS SEJAM PREECHIDOS
    if (Nome.length === 0 || Email.length === 0 || Msg.length === 0) {
        alert('Erro: Todos os campos devem ser preenchidos!');}
    
    // CONDICAO PARA VERIFICACAO DE EMAIL SIMPLES
    else{
        let splitEmail = Email.split('@');

        // MENSAGEM DE SUCESSO
        if (splitEmail.length === 2){
            alert('Mensagem enviada com sucesso!');
        
        // LIMPAR ESPACOS QUANDO MENSAGEM FOR ENVIADA
        document.getElementById('nome').value = '';
        document.getElementById('email').value= '';
        document.getElementById('msg').value = '';}
        
        // MENSAGEM DE ERRO GERAL
        else{
            alert('Erro: Email não válido!');}
    }

}

// FUNCAO PARA ESCONDER MENU
function esconderMenu(){
    // VINCULANDO ELEMENTOS DO FORMULARIO HTML PARA O JAVASCRIPT
    let menu = document.getElementById('menu');


    //CONDICOES PARA ESCONDER/MOSTRAR MENU
    if (menu.style.display === 'none' || menu.style.display === ''){
        menu.style.display = 'block';}

    else{
        menu.style.display = 'none';
    }
}