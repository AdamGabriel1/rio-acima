# Rio acima

O portfólio de Adam Gabriel Garcia de Souza como uma viagem de barco. É noite, o rio sobe a partir de Maués, e cada casa na margem é um projeto. O holofote do barco é de quem visita: onde a luz bate, aparecem as cores claras. A viagem termina de manhã, no trapiche.

## Como navegar

- Role a página, use as setas do teclado ou os botões Voltar e Seguir.
- Mova o mouse, ou toque na tela, para apontar a luz. Clique numa casa para ir até ela.
- No laboratório, ligue as 10 máquinas à mão e com NixOS e compare os tempos da pesquisa.
- Ver em lista mostra todo o conteúdo em texto, sem a viagem.
- O som (motor, grilos, água) começa desligado e é gerado pelo navegador.

## Como rodar

```sh
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Não há dependências nem etapa de construção. Os testes pedem Node.js: `npm test`.

## Como mudar

| Arquivo | O que tem |
|---|---|
| `js/viagem.js` | Os trechos, as paradas, os textos e os links |
| `js/pintura.js` | O desenho de cada casa, da mata e do barco |
| `js/pagina.js` | A câmera, a luz, a água, o amanhecer e a placa com o texto |
| `js/som.js` | O som |

Para pôr um projeto novo, acrescente uma parada em `viagem.js` e uma função com o mesmo nome em `CASAS`, no `pintura.js`. O dia e a noite saem do mesmo desenho. O teste avisa se faltar algum dos dois.

A página usa Canvas 2D, sem WebGL, e, em computadores mais lentos, baixa a resolução enquanto o barco anda. Com a preferência por menos movimento ligada no sistema, o barco não balança e a câmera não desliza.

No tema claro, a viagem inteira é de dia. As casas são pintadas com cores comuns e a função `fria`, no `pintura.js`, leva todas para a paleta.

Visual: `css/tokens.css`, `components.css` e `tema.css` são cópias do design system do [portfolio](https://github.com/AdamGabriel1/portfolio) usadas no blog. Só `css/styles.css` é deste site.

## Licença

MIT. Veja [LICENSE](LICENSE).
