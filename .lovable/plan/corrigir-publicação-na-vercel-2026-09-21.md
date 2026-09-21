# Corrigir publicação na Vercel

## Alterações
- Fazer o Nitro usar automaticamente o formato de saída nativo da Vercel durante builds executados nessa plataforma.
- Remover do `vercel.json` a pasta estática e o redirecionamento para `index.html`, pois eles ignoram o servidor do TanStack Start e causam o 404.
- Manter a configuração atual da Netlify sem alterações.

## Validação
- Simular localmente um build com o ambiente da Vercel e confirmar a criação de `.vercel/output`, incluindo as regras de rota e a função do servidor.
- Conferir os registros de compilação após as mudanças.

## Observação
Depois da correção, será necessário iniciar uma nova implantação na Vercel para o endereço publicado receber os novos arquivos.
