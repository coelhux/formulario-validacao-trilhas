# Formulário de inscrição - Programa Trilhas

Desafio 02: formulário com validação, feito em dupla
- HTML e CSS: Raimundo Kêmerson
- JavaScript: Francineide Letícia

## Nomes que serão usados no HTML (para o JavaScript)

| Campo              | id do campo  | id da mensagem de erro |
|--------------------|--------------|------------------------|
| Nome completo      | nome         | -                      |
| Data de nascimento | nascimento   | erro-nascimento        |
| CPF                | cpf          | erro-cpf               |
| Sexo               | sexo         | -                      |
| E-mail             | email        | erro-email             |
| Telefone           | telefone     | erro-telefone          |
| Termos             | termos       | -                      |

O formulario tem o id 'formulario-inscricao' 

## CLasses CSS para os erros

- 'campo-invalido': para adicionar no campo quando o valor estiver incorreto/errado (borda vermelha)
- 'mensagem-erro': classe do texto de erro que aparece embaixo do campo

Para mostrar um erro, o JavaScript coloca o texto dentro do elemento de erro.
Exemplo: 'document.getElementById("erro-email").textContent = "Insira um e-mail válido";'

