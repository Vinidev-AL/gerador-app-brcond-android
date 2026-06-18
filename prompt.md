# Gerador de Aplicativos White Label Android

## Objetivo

Desenvolver uma aplicação desktop capaz de gerar versões personalizadas de um aplicativo Android WebView a partir de um projeto base.

O aplicativo gerado será utilizado em modelo white-label, onde o código-fonte permanece praticamente igual entre clientes, alterando apenas configurações, identidade visual e parâmetros específicos.

---

# Funcionalidades

## 1. Nome minúsculo do App

Campo:

**Nome minúsculo do app (usado para pacotes e configurações)**

Exemplo de valor:

```
grupopop
```

O sistema deverá localizar todas as ocorrências da string:

```
garantcon
```

e substituí-las pelo valor informado.

Regras:

* A substituição deve ocorrer apenas quando a palavra estiver totalmente em minúsculo.
* Deve funcionar mesmo quando a string estiver concatenada com outros caracteres.

Exemplos:

```
garantcon -> grupopop
appgarantcon -> appgrupopop
garantcon_app -> grupopop_app
```

Não substituir:

```
GARANTCON
GarantCon
Garantcon
```

---

## 2. Nome do APP

Campo:

**Nome do APP**

O sistema deverá localizar todas as ocorrências da string:

```
GARANTCON
```

e substituí-las pelo valor informado.

Regras:

* Substituir apenas ocorrências totalmente em maiúsculo.
* O valor informado poderá conter letras maiúsculas e/ou minúsculas.

Exemplo:

```
GARANTCON -> Grupo Pop
```

Não substituir:

```
garantcon
GarantCon
```

---

## 3. Ícone do Aplicativo

Campo:

**Ícone do App**

Formato esperado:

* PNG
* 1024x1024 pixels

A imagem enviada deverá substituir:

```
resources/icon.png
```

---

## 4. Splash Screen

Campo:

**Ícone Splash**

Formato esperado:

* PNG
* 1024x1024 pixels

A imagem enviada deverá substituir:

```
resources/splash-android.png
```

---

## 5. Logo Offline

Campo:

**Logo Offline**

Formato esperado:

* PNG
* 76x76 pixels

A imagem enviada deverá substituir:

```
www/icone-br.png
```

---

## 6. Pastas Mipmap

Campo:

**Pastas Mipmap**

O usuário poderá selecionar uma ou mais pastas contendo recursos Android.

Destino:

```
resources/android/icon/
```

Funcionamento:

1. Apagar todo o conteúdo atual da pasta.
2. Copiar para ela as pastas selecionadas pelo usuário.

Exemplo:

```
mipmap-hdpi
mipmap-mdpi
mipmap-xhdpi
mipmap-xxhdpi
mipmap-xxxhdpi
```

---

## 7. UUID

Campo:

**UUID**

O sistema deverá substituir no arquivo:

```
www/login.html
```

a seguinte string:

```
E95850AB-8D71-45C6-8936-602C28EB5DC8
```

pelo UUID informado pelo usuário.

A substituição deve ocorrer em todas as ocorrências encontradas.

---

## 8. Diretório de Saída

Campo:

**Pasta de destino dos projetos gerados**

Funcionamento:

* O usuário seleciona uma pasta.
* O sistema deve salvar essa configuração localmente.
* Nas próximas execuções a pasta deve ser carregada automaticamente.

---

## 9. Gerar Código do Aplicativo

Botão:

**GERAR CÓDIGO DO APLICATIVO**

Funcionamento:

1. Criar uma nova pasta utilizando o valor informado em "Nome do APP".
2. Copiar o projeto base para dentro dessa pasta.
3. Aplicar todas as personalizações configuradas.
4. Salvar o projeto final gerado.

Exemplo:

```
Projetos/
└── Grupo Pop/
    └── codigo-fonte-do-app/
```

Isso permite armazenar junto da pasta principal documentos, credenciais e outros arquivos relacionados ao cliente.

## 10. O template base vai ficar na raiz do projeto

---

# Requisitos Adicionais

* Exibir barra de progresso durante a geração.
* Exibir relatório final das alterações realizadas.
* Validar dimensões mínimas dos arquivos enviados.
* Validar formato PNG para ícones e splash.
* Validar UUID antes de iniciar a geração.
* Impedir geração caso algum campo obrigatório esteja vazio.
* Permitir reutilizar a mesma configuração para múltiplos clientes.
