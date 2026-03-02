let pontos = 7600;
let pontos_necessarios = 8000;
if (pontos >= pontos_necessarios) {
    console.log('Você está no nível 2!');
} else {
    const left = pontos_necessarios - pontos;
    console.log('você precisa de ' + left + '  pontos para chegar ao nível 2');
}