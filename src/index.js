


function ranking(vitoria, derrota) {

    let saldoVitorias = vitoria - derrota;
    let nivel = "";
    
    if (vitoria <= 10){
        nivel="Ferro";
    } else if (vitoria > 10 && vitoria <= 20) {
        nivel="Bronze";
    } else if (vitoria > 20 && vitoria <= 50) {
        nivel="Prata";
    } else if (vitoria > 50 && vitoria <= 80) {
        nivel="Ouro";
    } else if (vitoria > 80 && vitoria <= 90) {
        nivel="Diamante";
    } else if (vitoria > 90 && vitoria <= 100) {
        nivel="Lendário";
    } else if (vitoria >= 101) {
        nivel="Imortal";
    }

    return {saldoVitorias, nivel};
}


const resultadoFinal = ranking(65,25);

console.log(`O Herói tem de saldo de ${resultadoFinal.saldoVitorias} está no nível de ${resultadoFinal.nivel}.`);

// Esse demorou bastante pra eu fazer, precisei de quase dois dias com a inteligencia artificial me ensinando pra entender.