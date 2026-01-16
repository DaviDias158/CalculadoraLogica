class Lexico {
    constructor() {
        this.validSymbols = new Set("ABCDEFGHIJKLMNOPQRSTUVWXYZ~^v>z()");
    }

    analisar(entrada) {
        let tokens = [];
        for (let char of entrada) {
            if (!this.validSymbols.has(char)) {
                throw new Error(`Símbolo inválido encontrado: ${char}`);
            }
            tokens.push(char);
        }
        return tokens;
    }
}

// Exemplo de uso:
try {
    let lexico = new Lexico();
    let tokens = lexico.analisar("(A>B)^~C");
    console.log("Tokens válidos:", tokens);
} catch (error) {
    console.error(error.message);
}
