class Sintatico {
    constructor() {
        this.operators = new Set(["^", "v", ">", "z"]);
    }

    validar(tokens) {
        let balance = 0;
        let lastToken = null;

        for (let i = 0; i < tokens.length; i++) {
            let token = tokens[i];

            if (token === "(") {
                balance++;
            } else if (token === ")") {
                balance--;
                if (balance < 0) return false; // Parêntese fechando sem abrir
            } else if (this.operators.has(token)) {
                if (!lastToken || this.operators.has(lastToken) || lastToken === "(") {
                    return false; // Operador mal posicionado
                }
            } else if (token === "~") {
                if (i === tokens.length - 1 || tokens[i + 1] === ")" || this.operators.has(tokens[i + 1])) {
                    return false; // Negação sem operando válido
                }
            } else {
                if (lastToken && !this.operators.has(lastToken) && lastToken !== "(" && lastToken !== "~") {
                    return false; // Dois operandos seguidos sem operador
                }
            }
            lastToken = token;
        }

        return balance === 0 && !this.operators.has(lastToken); // Verifica fechamento correto
    }
}

// Exemplo de uso:
try {
    let sintatico = new Sintatico();
    let tokens = ["(", "A", ">", "B", ")", "^", "~", "C"];
    console.log("Fórmula válida?", sintatico.validar(tokens));
} catch (error) {
    console.error(error.message);
}
