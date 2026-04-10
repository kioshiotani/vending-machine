# Projeto Máquina de Refrigerante

Este projeto é uma atividade avaliativa desenvolvida para a disciplina **Introdução ao Desenvolvimento Web (SCC0219)**. A aplicação simula o funcionamento de uma vending machine interativa.

---

## Como Executar o Projeto

Para rodar o projeto localmente, certifique-se de ter o [Node.js](https://nodejs.org/) instalado. Na raiz do repositório, execute o seguinte comando:

```
npx http-server . -o -p 9999
```

---

## Instruções de uso da máquina

* Clicar nas bebidas para escolher.
   * Se o saldo for menor que o preço, a máquina exibe o preço no display.
   * Se o saldo for maior ou igual, a máquina efetua a compra da bebida.
* Arrastar moedas para a área de inserção de moedas na máquina para adicionar saldo.
* Após comprar a bebida retirar-la e jogar no lixo.
* Se houver troco, retirar o troco na área abaixo do local de inserção de moedas e dropar na carteira (área em que estão as moedas).
