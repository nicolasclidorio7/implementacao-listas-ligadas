# Implementação de Listas Ligadas

Projeto simples para demonstrar uma **lista simplesmente ligada** usando HTML, CSS e JavaScript.

## Funcionalidades

- Inserir um elemento no início da lista.
- Inserir um elemento no final da lista.
- Remover a primeira ocorrência de um valor.
- Buscar um valor na lista.
- Percorrer e exibir a sequência de elementos.
- Limpar toda a lista.
- Visualizar os nós, as setas, o primeiro nó (`head`), o último (`tail`) e o tamanho.

## Como executar

Não precisa instalar nada.

1. Baixe e extraia o arquivo ZIP.
2. Abra a pasta `implementacao-listas-ligadas`.
3. Dê dois cliques no arquivo `index.html`.
4. O projeto será aberto no navegador.

Também é possível abrir a pasta no Visual Studio Code e usar a extensão **Live Server**, clicando com o botão direito em `index.html` e escolhendo **Open with Live Server**.

## Como testar

1. Digite `10` e clique em **Inserir no final**.
2. Digite `20` e clique em **Inserir no final**.
3. Digite `5` e clique em **Inserir no início**.
4. A lista ficará: `5 → 10 → 20 → NULL`.
5. Busque ou remova um desses valores para testar as operações.

## Como funciona

Uma lista ligada é formada por nós (*nodes*). Cada nó guarda:
- um valor;
- uma referência chamada `next`, que aponta para o próximo nó.

A lista mantém:
- `head`: referência para o primeiro nó;
- `tail`: referência para o último nó;
- `size`: quantidade de elementos.

O último nó aponta para `null`, indicando que a lista terminou.

## Arquivos do projeto

- `index.html`: estrutura da página.
- `style.css`: aparência e organização visual.
- `script.js`: implementação da lista e operações.
- `README.md`: instruções do projeto.

## Tecnologias

- HTML5
- CSS3
- JavaScript (classes e manipulação do DOM)
