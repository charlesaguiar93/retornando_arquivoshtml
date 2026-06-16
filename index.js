var http = require("http");
var fs = require("fs"); // Importa o File System para ler arquivos

http.createServer(function(request, response) {
  
  // 1. Lê o arquivo HTML que está na mesma pasta
  fs.readFile("index.html", function(erro, conteudo) {
    
    if (erro) {
      console.log(erro); // Mostra o erro no terminal se o arquivo não existir
    } else {
      // 2. Envia todo o texto/código do arquivo HTML para o navegador
      response.write(conteudo);
    }
    
    // 3. Finaliza a conexão (dentro do callback, garantindo que o arquivo terminou de ser lido)
    response.end();
    
  });

}).listen(8081);

console.log("Servidor rodando em http://localhost:8081");
