# Comandas – Parada Obrigatória

Sistema de comandas da barraca na feira de Iturama: lança o pedido por mesa, imprime na mini impressora térmica Bluetooth e fecha a conta (Pix, débito, crédito ou Alelo).

## Como publicar (GitHub Pages)
1. Crie um repositório, por exemplo `comandas-parada`.
2. Suba o `index.html`.
3. Vá em Settings → Pages → Branch `main` → Save.
4. Abra o link `https://jmarcelogomesparreira-ship-it.github.io/comandas-parada/` no **Chrome do celular** e toque em ⋮ → **Adicionar à tela inicial**.

> O Bluetooth só funciona em página com https (o GitHub Pages já é) e no Chrome do Android.

## Impressora
- **Modo Bluetooth direto:** toque em "🖨 Conectar" e escolha a impressora. Se fechar a página, é só conectar de novo.
- **Modo RawBT:** use se a impressora não aparecer na lista (algumas usam Bluetooth "clássico"). Instale o app **RawBT** na Play Store, pareie a impressora nele e escolha esse modo em Ajustes.
- Papel: bobina térmica de 58 mm.

## Como usar
- **Mesas:** toque na mesa → toque nos itens → **🖨 Pedido** imprime só o que é novo. Se a mesa pedir mais coisa depois, sai só o que foi acrescentado.
- **Observação:** toque no nome do item na comanda (ex.: "meio a meio com frango").
- **Fechar conta:** escolha a forma de pagamento. Pode imprimir a conta pro cliente.
- **Viagem/balcão:** "+ Novo pedido" com o nome do cliente.
- **Resumo:** total da feira, valor por forma de pagamento, mais vendidos e contas fechadas (dá pra reabrir uma conta). Tem o botão "Copiar resumo" pra colar no chat e o botão "Encerrar feira", que zera o contador. A feira vira a noite, por isso só encerre no fim.
- **Ajustes:** preços, cardápio, número de mesas e backup.

Os dados ficam salvos no próprio celular. De vez em quando, faça um backup.

## Ligação com o Google Planilhas
A planilha **Parada Obrigatória – Controle** recebe cada conta fechada (abas Vendas e Clientes) e calcula estoque, preços e o painel.

1. Na planilha: **Extensões → Apps Script**. Apague o que estiver lá, cole o conteúdo de `apps-script.gs` e salve.
2. **Implantar → Nova implantação → tipo "App da Web"**. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**. Autorize com sua conta Google.
3. Copie o endereço que termina em `/exec`.
4. No app: **Ajustes → Google Planilhas** → cole o endereço → **Testar conexão**.
5. A senha padrão é `parada2026` (aba Config da planilha, célula B12). Se mudar lá, mude no app também.

Sem internet na feira, as vendas ficam na fila e sobem sozinhas quando a internet voltar.
