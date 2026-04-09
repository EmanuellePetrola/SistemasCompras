let total = 0;

function adicionar() {
    let pagamento = document.getElementById("pagamento").value;

    total += 10;

    let taxa = 0;

    if (pagamento === "Cartão") {
        taxa = total * 0.10;
    } else if (pagamento === "Pix") {
        taxa = total * 0.05;
    }

    let totalFinal = total + taxa;

    document.getElementById("total").innerHTML =
        "Total: " + total + "<br>" +
        "Taxa: " + taxa + "<br>" +
        "Valor Total: " + totalFinal;
}