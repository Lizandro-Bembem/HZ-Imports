# HZ Imports: loja demonstrativa

Precisa apenas do Node.js. Não há dependências para instalar.

```
npm start        # abre em http://localhost:3000
npm test         # confere sacola, formulários e catálogo
```

Para usar outra porta no PowerShell: `$env:PORT=3001; npm start`

## Onde editar

- `public/js/loja.js`: telefone, e-mail, endereço, categorias, produtos, preços, benefícios e depoimentos.
- `public/index.html`: títulos e textos das seções.
- `public/css/style.css`: cores, no bloco `:root`.
- `public/img/`: fotos. A de cada produto usa o `id` dele como nome (proporção 5:6, por exemplo 800x960).
- Seção "Estilo, qualidade e presença": as fotos são temporárias. Troque os `src` no bloco marcado `IMAGENS TEMPORÁRIAS` de `public/index.html`.
- Faixa de palavras: a lista dentro de `id="faixa"` em `public/index.html`.

Com os dados reais no lugar, mude `demonstracao` para `false` em `loja.js` para tirar os avisos de exemplo.

## O que é demonstrativo

Produtos, preços e depoimentos são fictícios. Login, cadastro, recuperação de senha e pagamento são só interface: nada é salvo nem enviado. A sacola fica guardada no navegador do cliente.

## Imagens e fontes

As fotos são do Unsplash (licença livre para uso comercial) e devem ser trocadas pelas dos produtos da loja. A logo foi redesenhada em vetor a partir da foto de perfil; se houver o arquivo original, substitua `logo.svg` e `logo-marca.svg`. Fontes: Montserrat e Figtree (SIL Open Font License).
