function validarFormulario() {
    let nome = document.forms[0].nome.value;
    let email = document.forms[0].email.value;
    let mensagem = document.forms[0].mensagem.value;

    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos!");
        return false;
    }
    alert("Mensagem enviada com sucesso!");
    return true;
}
