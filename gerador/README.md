# Gerador de Aplicativos White Label Android

Aplicação desktop que gera versões personalizadas do aplicativo Android WebView
a partir do **template base** localizado na raiz deste projeto.

## Como executar

**Opção 1 — Atalho (Windows):**
Dê um duplo clique em `Gerador White Label.bat` (na raiz do projeto).

**Opção 2 — Linha de comando:**
```bash
python gerador/gerador.py
```

Requisitos: **Python 3.8+** (já inclui o Tkinter no Windows). Não há
dependências externas para instalar.

## Como funciona

A ferramenta lê o template base (tudo na raiz do projeto, exceto a própria
pasta `gerador/`, `.git/` e arquivos auxiliares), copia para a pasta de
destino e aplica as personalizações.

### Campos

| Campo | Descrição |
|-------|-----------|
| **Nome minúsculo do app** \* | Substitui `garantcon` (apenas minúsculas). Ex.: `grupopop`. Funciona concatenado (`appgarantcon` → `appgrupopop`). |
| **Nome do APP** \* | Substitui `GARANTCON` (apenas maiúsculas). Ex.: `Grupo Pop`. Também nomeia a pasta gerada. |
| **Ícone do App** | PNG mín. 1024×1024 → `resources/icon.png`. |
| **Ícone Splash** | PNG mín. 1024×1024 → `resources/splash-android.png`. |
| **Logo Offline** | PNG mín. 76×76 → `www/icone-br.png`. |
| **Pastas Mipmap** | Uma ou mais pastas; apaga e substitui o conteúdo de `resources/android/icon/`. |
| **UUID** \* | Substitui `E95850AB-8D71-45C6-8936-602C28EB5DC8` em `www/login.html`. |
| **Pasta de destino** \* | Onde salvar os projetos gerados. É lembrada entre execuções. |

\* Campos obrigatórios. As imagens e mipmaps são opcionais — se não forem
enviados, os arquivos originais do template são mantidos.

### Resultado

```
<pasta de destino>/
└── <Nome do APP>/
    └── codigo-fonte-do-app/   ← projeto Cordova personalizado
```

A pasta intermediária com o nome do cliente permite guardar, ao lado do
código, documentos e credenciais do cliente.

## Regras de substituição

- `garantcon` → substituição **literal e sensível a maiúsculas**. Por isso
  `GARANTCON`, `GarantCon` e `Garantcon` **não** são alterados pelo campo
  minúsculo.
- `GARANTCON` → substituído apenas quando totalmente em maiúsculo.
- As substituições percorrem todos os arquivos de **texto** do projeto;
  arquivos binários (imagens, fontes, etc.) são ignorados automaticamente.

## Configuração persistente

Os valores preenchidos são salvos em `gerador/config.json` e recarregados na
próxima execução, permitindo reutilizar a mesma configuração para vários
clientes (basta ajustar nome, UUID e imagens).
