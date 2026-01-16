const pokemons = [
  {
    nome: "Poochyena",
    nivel: 2,
    genero: "Macho",
    hpAtual: 13,
    hpMaximo: 13
  },
  {
    nome: "Zigzagoon",
    nivel: 2,
    genero: "Fêmea",
    hpAtual: 13,
    hpMaximo: 13
  },
  {
    nome: "Dragonite",
    nivel: 5,
    genero: "Macho",
    hpAtual: 25,
    hpMaximo: 25
  },
  {
    nome: "Dragonite",
    nivel: 5,
    genero: "Fêmea",
    hpAtual: 21,
    hpMaximo: 21
  },
  {
    nome: "Dragonite",
    nivel: 5,
    genero: "Fêmea",
    hpAtual: 21,
    hpMaximo: 21
  },
  {
    nome: "Poochyena",
    nivel: 3,
    genero: "Fêmea",
    hpAtual: 15,
    hpMaximo: 15
  },
  {
    nome: "Wurmple",
    nivel: 2,
    genero: "Macho",
    hpAtual: 7,
    hpMaximo: 11
  }
];

pokemons.forEach(pokemon => {
    console.log(`${pokemon.nome} Cadastrado com sucesso!`);
});