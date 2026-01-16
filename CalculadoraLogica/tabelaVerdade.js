class TabelaVerdade {
    constructor() {}

    gerarTabela(formula) {
        let variaveis = this.extrairVariaveis(formula);
        let linhas = 1 << variaveis.length; // 2^n linhas na tabela verdade
        let tabela = [];

        for (let i = 0; i < linhas; i++) {
            let valores = this.gerarAtribuicao(variaveis, i);
            let resultado = this.avaliarFormula(formula, valores);
            tabela.push({ ...valores, resultado });
        }

        return tabela;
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
    let tabela = new TabelaVerdade();
    let formula = "(A>B)^B";
    console.table(tabela.gerarTabela(formula));
} catch (error) {
    console.error(error.message);
}
