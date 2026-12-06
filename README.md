# Formulário de inscrição - Programa Trilhas

Desafio 02: formulário com validação, feito em dupla
- HTML e CSS: Raimundo Kêmerson
- JavaScript: Francineide Letícia

## Nomes que serão usados no HTML (para o JavaScript)

CAMPO               ID DO CAMPO             ID DA MENSAGEM DE ERRO 

Nome completo       nome                    --
Data de Nascimento  nascimento              erro-nascimento
CPF                 cpf                     erro-cpf
Sexo                sexo                    -
E-mail              email                   erro-email
Telefone            telefone                erro-telefone
Termos              termos                  --

## CLasses CSS para os erros

- 'campo-invalido': para adicionar no campo quando o valor estiver incorreto/errado (borda vermelha)
- 'mensagem-erro': classe do texto de erro que aparece embaixo do campo

Para mostrar um erro, o JavaScript coloca o texto dentro do elemento de erro.
Exemplo: 'document.getElementById("erro-email").textContent = "Insira um e-mail válido";'

