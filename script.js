const amount = document.getElementById("amount")
const coin = document.getElementById("currency")
const form = document.querySelector("form")
const DOLAR = 5.44
const LIBRA = 6.99
const EURO = 7
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")
amount.addEventListener("input", () => {
    const regex = /\D+/g
    amount.value = amount.value.replace(regex, "")
})
form.onsubmit = (event) => {
    event.preventDefault()
    switch (coin.value) {
        case "USD":
            convert(amount.value, DOLAR, "US$")
            break;
        case "EUR":
            convert(amount.value, EURO, "€")
            break;
        case "GBP":
            convert(amount.value, LIBRA, "£")
            break;
    }
}
function convert(amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = ${real(price)}`
        footer.classList.add("show-result")
        let total = amount * price
        if (isNaN(total)){
         return alert("por favor informe um numero")
        }
        total = real(total).replace("R$", "")
        result.textContent = `${total} Reais `

    } catch (error) {
        footer.classList.remove("show-result")
        console.log(error)
        alert("erro tente de novo uma proxima hora")

    }
    function real(value) {
        return Number(value).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })

    }

}