# Identidade personalizada

Requer o Disping Premium.

Uma identidade personalizada dá ao Disping nome, avatar e bio próprios em um servidor. Todas as mensagens que o Disping publica nesse servidor a usam, inclusive as notificações.

## Configurar uma identidade personalizada {#set-up-a-custom-identity}

1. Abra o servidor no [painel](/dashboard).
2. Clique em **Personalizar bot** no cabeçalho.
3. Em **Avatar**, clique em **Enviar** ou arraste uma imagem para o avatar, ou clique em **Usar ícone do servidor**.
4. Na janela **Recortar avatar**, arraste a imagem para posicioná-la e use **Zoom** para redimensioná-la. Clique em **Aplicar**.
5. Preencha **Nome** e, se quiser, **Bio**.
6. Confira a prévia nas abas **Mensagem** e **Perfil**.
7. Clique em **Salvar alterações**.

A mudança aparece no Discord em poucos segundos.

## Requisitos e limites {#requirements-and-limits}

<table>
<thead><tr><th>Campo</th><th>Limite</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP ou GIF, de até 8 MB. O Disping corta a imagem em formato quadrado e a comprime. Dos GIFs, é usado o primeiro quadro.</td></tr>
<tr><td>Nome</td><td>Até 32 caracteres. Não são permitidos nomes que contenham "discord", "clyde", "system", "@everyone" ou "@here", nem compostos apenas de caracteres em branco.</td></tr>
<tr><td>Bio</td><td>Até 190 caracteres.</td></tr>
</tbody>
</table>

- Sem o Premium, a página ainda pode ser usada para experimentar uma identidade e ver a prévia. O botão de salvar mostra **Desbloquear com o Premium** e abre a página de compra. Se você ainda puder começar um teste grátis, ele mostra **Começar teste grátis de 14 dias** e abre o pagamento diretamente.
- Um nome personalizado precisa da permissão **Alterar apelido**. Se ela faltar, a página mostra um aviso com o botão **Corrigir permissão**. O avatar e a bio podem ser salvos sem ela.
- As alterações podem ser salvas uma vez a cada 30 segundos.

## Redefinir ou remover a identidade {#reset-or-remove-the-identity}

- **Restaurar padrão**, abaixo do avatar, limpa o avatar personalizado. Deixar **Nome** ou **Bio** em branco usa o nome padrão ou nenhuma bio. Salve para aplicar.
- **Redefinir**, no rodapé, descarta as alterações não salvas.
- **Remover identidade** devolve ao Disping o nome, o avatar e a bio padrão e exclui a identidade salva.

## Observações {#notes}

- As notificações enviadas por um [webhook personalizado](/docs/notifications/webhooks) mantêm o nome e o avatar do webhook.
- Se o Premium terminar, o Disping volta à aparência padrão. A identidade fica salva e é aplicada de novo quando o Premium é renovado. Consulte [Quando o Premium termina](/docs/premium#when-premium-ends).
