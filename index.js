let herois = [
    { nome: "Orion", xp: 500 },
    { nome: "Zephyra", xp: 3500 },
    { nome: "Kaeron", xp: 6300 },
    { nome: "Jason", xp: 14000 }
];

// Laço para percorrer os herois
for (let i = 0; i < herois.length; i++) {
    const xp = herois[i].xp;      // pegar xp do herói atual
    const nome = herois[i].nome;  // pegar nome do herói atual
    let nivel = "";               // declarar a variável antes de usar

    // Estrutura de decisão
    if (xp <= 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }

    console.log(O Herói de nome ${nome} está no nível de ${nivel});
}