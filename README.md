# test-npm

Pacote npm mínimo que exibe `hello world` ao ser instalado.

## Instalação pelo git

```bash
npm install --foreground-scripts git+https://github.com/mateusmoutinho/test-npm.git
```

O `--foreground-scripts` é necessário porque, desde o npm 7, a saída dos
scripts de instalação das dependências fica oculta por padrão.
