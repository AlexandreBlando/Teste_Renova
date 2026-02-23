# 🧪 Teste Prático Renova 🧪 

**Responsável:** Blando Alexandre

**Data de Criação:** 19/02/2026  

---

## 🎯 Objetivo  
Cumprir os requisitos informados no Teste Prático

## 🔎 Visão Geral da Estratégia

O desafio foi dividido em três frentes: Web, API e Banco.
A abordagem utilizada foi investigativa, priorizando:

- Fluxos críticos de negócio
- Análise de inconsistências
- Validação de contrato
- Cálculo financeiro com validação manual


## Como Executar Exercicio_01 
### 📦 Dependências do Projeto

Após estar localizado na pasta do Exercicio_01:

    Instale manualmente:

    npm install cypress --save-dev
    npm install @faker-js/faker --save-dev

    Execute o comando:
    npx cypress open

    Com o Cypress aberto selecione o Arquivo "Registro"

## 🧠 Exercicio 01 -  Portal Web (Automação e Levantamento de Cenários)

### 📌 Em vez de tentar cobrir tudo superficialmente, foi automatizado como prova técnica somente a etapa de:

    Cadastro de Novo Usuário

#### ✅ Priorização estratégica 

O fluxo de compra foi definido como prioridade estratégica por representar o maior impacto financeiro do sistema.

Foi implementado apenas o cadastro como prova técnica de estrutura e organização, mantendo o restante como priorização estratégica.

    Processo padrão do Novo Cliente:  Cadastro > Login > Seleção de Produtos Carrinho > Checkout > Pagamento > Order Placed

    Validações Intermediárias: Exclusão de Itens do Carrinho, Alteração de Endereço, Comentários do Pedido

#### ❌ O que não seria automatizado em um primeiro momento:

    Testes puramente visuais por alta fragilidade e baixo retorno.

    Testes de compatibilidade cross-browser pois o objetivo era validar fluxo e não compatibilidade.

    Testes de performance pois o escopo do desafio é funcional.

    Cenários negativos extensivos (ex: cartão inválido, erro 500, etc.)

## 🧠 Exercicio 02 -  Validação de API REST

A API Mockada apresenta diversos problemas desde a falta de validação até inconsistência do contrato abaixo encontra-se alguns exemplos.

### Estratégia Utilizada

- Validação de estrutura via comparação com retorno real
- Testes negativos com payload inválido
- Testes de consistência entre endpoints
- Comparação entre documentação e resposta real

Testes Realizados através do Postman:

Local: Exercicio 02/

### 🛒 Products

| Site                 | Postman            |
|:--------------------:|:------------------:|
| Get all products     | Search_Allproducts |
| Get a single product | Search_ProductID   |
| Add a new product    | Add_NewProduct     |
| Update a product     | Update_ProductID   |
| Delete a product     | Delete_ProductID   |

#### ⚠️ Problemas Identificados ⚠️ 

#####  Search_ProductID
     O endpoint retorna o objeto rating sem que esse campo esteja claramente documentado como esperado.

#####  Add_NewProduct
    O endpoint permite a criação de produtos com payload vazio ou inválido, sem validação dos campos obrigatórios.

#####  Update_ProductID

    O endpoint retorna status 200 OK, porém não realiza validação adequada do payload enviado. Com base nos testes realizados, a resposta só é retornada corretamente quando o campo rating está presente, embora esse campo não seja definido como obrigatório na documentação, caracterizando uma inconsistência no contrato da API.



### 🛍️ Carts    


 | Site               | Postman          |
|:------------------:|:----------------:|
| Get all carts      | Search_AllCarts  |
| Get a single cart  | Search_CartID    |
| Add a new cart     | Add_NewCart      |
| Update a cart      | Update_CartID    |
| Delete a cart      | Delete_CartID    |

#### ⚠️ Problemas Identificados ⚠️ 

#####  Search_CartID

    A documentação indica retorno completo dos produtos com: ID, Title, Price, Description, Category, Image. 

    A API retorna apenas identificadores (productId) e quantidade.

##### Add_NewCart

    O endpoint retorna status 201 Created, porém não realiza validação adequada do payload enviado. Com base nos testes realizados, qualquer requisição contendo um JSON minimamente estruturado (com ao menos um par chave-valor) é aceita, independentemente do atendimento aos campos esperados.

##### Update_CartID
A resposta do endpoint não retorna os campos userId e products, apesar de estarem definidos como parte do schema esperado na documentação.

### 👤 Users

| Site               | Postman          |
|:------------------:|:----------------:|
| Get all users      | Search_AllUsers  |
| Get a single user  | Search_UserID    |
| Add a new user     | Add_NewUser      |
| Update a user      | Update_UserID    |
| Delete a user      | Delete_UserID    |

##### Search_UserID
O endpoint apresenta divergência entre o schema documentado e o retorno real da API. A resposta inclui campos adicionais (address, name, phone, __v) não descritos na documentação.

##### Add_Newuser

O endpoint retorna apenas o campo id, divergindo do schema documentado que indica retorno completo do objeto criado.


### 🔒 Auth

| Site  | Postman        |
|:-----:|:--------------:|
| Login | Auth_LoginUser |

##### 


## 🧠 Exercicio 03 - Banco de Dados (Análise e SQL)

    Foi realizada a exploração prévia do modelo relacional para identificar chaves primárias e estrangeiras, entendendo o relacionamento entre Orders, OrderDetails, Customers e Products. Compreendendo a tabela OrderDetails como elemento central para cálculos financeiros e volume de vendas, por concentrar quantidade, preço unitário e desconto.

### 🔹 Tarefa 01 - Identiﬁcar os  5 clientes  que mais  compraram (maior volume ﬁnanceiro).

Script: TotalPedidoCliente_TOP5.sql

Local: Teste_Pratico/Exercicio 03

#### ⚙️ Estratégia Utilizada

    - Utilização do Alias  OD = OrderDetails  e O = Orders;
    - Utilização a Fórmula para cálculo: UnitPrice * Quantity * ( 1 - Discount);
    - Junção com a tabela Orders para obtenção do CustomerID;
    - Utilização do select com TOP 5 para demonstrar somente os 5 primeiros como solicitado.


✅ Validação Query:

Realização do cálculo manual do pedido de ID 10248 (Tabela OrderDetails) // Agregação pelo CustomerID Validando o ID 10248


### 🔹 Tarefa 02 - Listar os  3 produtos  mais  vendidos  por quantidade.

Script: TotalPedidoProduto_TOP3.sql

Local: Teste_Pratico/Exercicio 03

#### ⚙️ Estratégia Utilizada
    - Somatório da coluna Quantity para identificar volume de vendas;
    - Agrupamento por ProductID;
    - Ordenação decrescente e uso do select com TOP 3.

✅ Validação Query:

Realização da Somatório manual dos Produtos do Pedido de ID 10248 (Tabela OrderDetails) // Agregação pelo ProductID Validando o ID 10248 // Comparação com o resultado agregado da query


### 🔹 Tarefa 03 - Calcular o faturamento total por ano.

Script: FaturamentoTotalAno.sql

Local: Teste_Pratico/Exercicio 03

#### ⚙️ Estratégia Utilizada
    - Utilização da Tabela OrderDetails para cálculo;
    - Join com com a tabela Orders para utilização do OrderDate;
    - **Melhorar escalabilidade para todos os anos**.

✅ Validação Query:

 Cálculo de Pedidos Individuais // Comparação com agregação anual // Somatoria através do Excel da Coluna.

### 🔹 Tarefa 04 - Identiﬁcar pedidos  com possível inconsistência (ex: pedido sem itens).
Script: Incositencia.sql

Local: Teste_Pratico/Exercicio 03
#### ⚙️ Estratégia Utilizada
    Exemplo de Inconsistência: Pedido sem data de Envio com mais de um ano realizado.


✅ Validação Query:

Verificação de registros com ShippedDate null

### 🔹 Tarefa 05 - Criar ao menos  uma query  que demonstre análise investigativa além do solicitado.

Script: TotalDescontoProduto.sql

Local: Teste_Pratico/Exercicio 03

#### ⚙️ Estratégia Utilizada
    - Indicar a necessidade de revisão de preço ou política de desconto para o item;
    - Agrupamento por Produto;
    - Order by que mais receberam desconto em valor total;
    - Calculo do valor total do desconto = UnitPrice * Quantity * Discount.


✅ Validação Query:

Validação do  ProductID = 15 (Genen Shouyu) realizando cálculo manual dos descontos aplicados e comparado com o valor da query.


## 🚀 Melhorias Futuras

- Estruturação em Page Object Model
- Integração com CI (GitHub Actions)
- Execução automatizada de API Completa ( Atualmente Parcial)
- Validação automática de schema JSON
- Cobertura dos cenários negativos críticos

## 🔗 Sites de Apoio

Geração de schema JSON:
https://jsonvalidator.dev/pt/toschema
