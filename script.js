const resultado = document.querySelector('#resultado')
const altura = document.querySelector('#altura')
const peso = document.querySelector('#peso')

const calciMCm = () => {
    if (altura.value !== ''&& peso.value !== ''){
        const imc = (peso.value / (altura.value * altura.value)).toFixed (2)
        let classification = ''

        if (imc < 18.5) {
            classification = "abixo do peso"
        } else if (imc < 25) {
            classification = 'peso normal'
        }else if (imc < 30){
            classification = 'acima do peso'
        } else if (imc < 35) {
             classification = 'Obesidade Grau I'
    } else if (imc < 41) {
      classification = 'Obesidade Grau II'
    } else {
      classification = 'Obesidade Grau III'
    }
    
    resultado.innerHTML = `IMC: ${imc} (${classification})`
  } else {
    resultado.innerHTML = 'Preencha os campos'
  }
}
        