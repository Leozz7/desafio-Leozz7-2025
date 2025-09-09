class Pessoa {
  constructor(brinquedos = []) {
    this.brinquedos = brinquedos;
  }

  getBrinquedos() {
    return this.brinquedos;
  }

  setBrinquedos(brinquedos) {
    this.brinquedos = brinquedos;
  }
}

class Animal {
  constructor(nome, brinquedos = []) {
    this.nome = nome;
    this.brinquedos = brinquedos;
  }

  getBrinquedos() {
    return this.brinquedos;
  }

  setBrinquedos(brinquedos) {
    this.brinquedos = brinquedos;
  }

  getNome() {
    return this.nome;
  }

  setNome(nome) {
    this.nome = nome;
  }
}

class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = new Pessoa(brinquedosPessoa1.split(","));
    const p2 = new Pessoa(brinquedosPessoa2.split(","));

    const catalogo = {
      Rex: ["RATO", "BOLA"],
      Mimi: ["BOLA", "LASER"],
      Fofo: ["BOLA", "RATO", "LASER"],
      Zero: ["RATO", "BOLA"],
      Bola: ["CAIXA", "NOVELO"],
      Bebe: ["LASER", "RATO", "BOLA"],
      Loco: ["SKATE", "RATO"],
    };

    const pessoas = [p1, p2];
    const animaisNomes = ordemAnimais.split(",");
    const resultado = [];

    for (const nome of animaisNomes) {
      const brinquedosAnimal = catalogo[nome];

      if (!brinquedosAnimal) {
        return { erro: "Animal inválido" };
      }

      const candidatos = [];

      for (let i = 0; i < pessoas.length; i++) {
        const pessoa = pessoas[i];
        if (this.verificaOrdem(pessoa.getBrinquedos(), brinquedosAnimal)) {
          candidatos.push(i + 1);
        }
      }

      if (candidatos.length === 1) {
        resultado.push(`${nome} - pessoa ${candidatos[0]}`);
      } else {
        resultado.push(`${nome} - abrigo`);
      }
    }

    return { lista: resultado.sort() };
  }

  verificaOrdem(brinquedosPessoa, brinquedosAnimal) {
    let idx = 0;

    for (const b of brinquedosPessoa) {
      if (
        idx < brinquedosAnimal.length &&
        b.toUpperCase() === brinquedosAnimal[idx].toUpperCase()
      ) {
        idx++;
      }
    }

    return idx === brinquedosAnimal.length;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
