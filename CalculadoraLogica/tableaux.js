class Tableaux {
    constructor() {}

    ehTautologia(formula) {
        // Implementação básica: gerar tabela verdade e verificar se todos os valores são verdadeiros
        let variaveis = this.extrairVariaveis(formula);
        let linhas = 1 << variaveis.length; // 2^n linhas na tabela verdade

        for (let i = 0; i < linhas; i++) {
            let valores = this.gerarAtribuicao(variaveis, i);
            let resultado = this.avaliarFormula(formula, valores);
            if (!resultado) return false; // Se houver um caso falso, não é tautologia
        }
        return true;
    }

    extrairVariaveis(formula) {
        let variaveis = new Set();
        for (let char of formula) {
            if (char >= 'A' && char <= 'Z') {
                variaveis.add(char);
            }
        }
        return Array.from(variaveis);
    }

    gerarAtribuicao(variaveis, index) {
        let atribuicao = {};
        for (let i = 0; i < variaveis.length; i++) {
            atribuicao[variaveis[i]] = Boolean((index >> i) & 1);
        }
        return atribuicao;
    }

    avaliarFormula(formula, valores) {
        // Avaliação simples substituindo valores
        let expressao = formula.replace(/([A-Z])/g, (match) => valores[match]);
        expressao = expressao.replace(/~/g, '!');
        expressao = expressao.replace(/\^/g, '&&');
        expressao = expressao.replace(/v/g, '||');
        expressao = expressao.replace(/>/g, '|| !'); // P > Q é equivalente a !P || Q
        expressao = expressao.replace(/z/g, '===' ); // P z Q é P === Q
        return eval(expressao);
    }
}

// Exemplo de uso:
try {
    let tableaux = new Tableaux();
    let formula = "(A>B)^B";
    console.log("É tautologia?", tableaux.ehTautologia(formula));
} catch (error) {
    console.error(error.message);
}
