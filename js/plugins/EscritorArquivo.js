/*:
 * @plugindesc Escreve um parâmetro ou mensagens em um arquivo externo (saida.txt).
 * @author Seu Nome
 *
 * @param TextoInicial
 * @text Texto Inicial
 * @desc Este texto será escrito no arquivo assim que o jogo começar.
 * @default Iniciando log...
 *
 * @help
 * ============================================================================
 * Como usar
 * ============================================================================
 * 1. Ative o plugin no Gerenciador de Plugins.
 * 2. O arquivo 'saida.txt' será criado na pasta raiz do seu projeto.
 * * COMANDO DE PLUGIN:
 * Para escrever algo durante o jogo, use o comando:
 * EscreverTexto Sua mensagem aqui
 *
 * Exemplo:
 * EscreverTexto O jogador abriu o baú de tesouro.
 * ============================================================================
 */

(function() {
    'use strict';

	console.log("Testando o LOG");
    // 1. Carregar parâmetros do plugin
    var parameters = PluginManager.parameters('EscritorArquivo');
    var textoInicial = String(parameters['TextoInicial'] || 'TextoTeste');

    // 2. Importar módulos do Node.js
    var fs = require('fs');
    var path = require('path');

    // 3. Definir o caminho do arquivo (pasta raiz do projeto)
    var base = path.dirname(process.mainModule.filename);
    var filePath = path.join(base, 'saida.txt');

    // Função interna para escrever no arquivo
    function escreverNoArquivo(conteudo) {
        // 'a' significa "append" (adicionar ao final). Use 'w' para sobrescrever.
        fs.appendFile(filePath, conteudo + '\n', function(err) {
            if (err) {
                console.error("Erro ao escrever no arquivo:", err);
            } else {
                console.log("Texto gravado: " + conteudo);
            }
        });
    }

    // 4. Ação ao iniciar (usa o parâmetro do plugin)
    if (textoInicial) {
        escreverNoArquivo("--- NOVA SESSÃO ---");
        escreverNoArquivo(textoInicial);
    }

    // 5. Criar Comando de Plugin para usar nos Eventos
    var _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _Game_Interpreter_pluginCommand.call(this, command, args);

        if (command === 'EscreverTexto') {
            // Une todos os argumentos em uma frase
            var textoParaEscrever = args.join(' ');
            escreverNoArquivo(textoParaEscrever);
        }
    };

})();