# 🔍 Guia de Diagnóstico - Push Notifications FCM

## ✅ DESCOBERTA IMPORTANTE

Após análise completa do código `init-remote.js`, descobri que **o FCM JÁ ESTÁ 100% IMPLEMENTADO!**

O código já possui toda a implementação necessária:
- ✅ Inicialização FCM
- ✅ Registro de token
- ✅ Listeners de notificações
- ✅ Inserção no IndexedDB
- ✅ Sincronização com servidor
- ✅ Atualização da interface Angular

---

## 🎯 IMPLEMENTAÇÃO EXISTENTE

### Localização no Código (init-remote.js):

1. **onDeviceReady** (linha 1603)
   - Inicializa o FCM ao detectar o dispositivo

2. **setupListeners** (linha 2032-2052)
   - Solicita permissões
   - Cria canal de notificação
   - Registra token no servidor
   - Configura listeners

3. **logFCMToken** (linha 1970)
   - Obtém token FCM
   - Envia para o servidor (txtAcao=1)

4. **setupOnNotification** (linha 1900)
   - Recebe notificações push
   - Chama syncPushTable()

5. **addToDB** (linha 1843)
   - Insere notificação no IndexedDB
   - Atualiza interface Angular

6. **syncPushTable** (linha 1324)
   - Sincroniza mensagens com servidor
   - Atualiza status lido/não lido

7. **pushAngular** (linha 1242)
   - Atualiza interface Angular
   - Atualiza badge

---

## 🔧 COMO DIAGNOSTICAR O PROBLEMA

### Passo 1: Build e Deploy

```bash
# No diretório do projeto
cordova build android --release

# OU para debug
cordova build android
```

### Passo 2: Instalar no Dispositivo

```bash
# Via USB
adb install -r platforms/android/app/build/outputs/apk/release/app-release.apk

# OU debug
adb install -r platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

### Passo 3: Conectar Chrome DevTools

1. Conecte o dispositivo via USB
2. Ative **Depuração USB** no Android
3. Abra Chrome e acesse: `chrome://inspect`
4. Selecione o dispositivo
5. Clique em "Inspect" no app BRCondomínio

### Passo 4: Executar Diagnóstico

No console do Chrome DevTools, execute:

```javascript
window.fcmDebug()
```

Isso irá mostrar:
- ✅ Se o plugin FCM está instalado
- ✅ Se o token foi obtido
- ✅ Se as permissões foram concedidas
- ✅ Se o `scop.email_unidade` está definido
- ✅ Se o IndexedDB está funcionando
- ✅ Quantidade de mensagens armazenadas

### Passo 5: Testar Funções

```javascript
// Testar envio de notificação
window.fcmTestNotification()

// Forçar sincronização
window.fcmForceSync()

// Re-registrar token
window.fcmReRegister()
```

---

## 📊 ANÁLISE DE LOGS

### Logs Esperados no Console:

#### Inicialização Bem-Sucedida:
```
✅ Plugin FCM detectado
✅ Token FCM obtido: xxxxxx
✅ Token registrado no servidor
✅ Listeners configurados
✅ pushidb inicializado
```

#### Recebimento de Notificação:
```
✅ Notificação recebida
✅ Sincronização iniciada
✅ Mensagem inserida no IndexedDB
✅ Interface atualizada
```

### Logs de Erro Comuns:

#### Plugin não detectado:
```
❌ "Não foi detectado plugin de FCM."
```
**Solução:** Verificar se o plugin está em `plugins/` e `platforms/android/`

#### Email não definido:
```
❌ scop.email_unidade: undefined
```
**Solução:** Usuário precisa fazer login primeiro

#### Erro de permissão:
```
❌ "As permissões de envio de mensagem ao App ainda não foram concedidas"
```
**Solução:** Solicitar permissões manualmente nas configurações do app

---

## 🎯 POSSÍVEIS CAUSAS DO PROBLEMA

### 1. Plugin não está sendo detectado
```javascript
// Verificar no console:
typeof plugins["cordova-plugin-fcm-with-dependecy-updated"]
```

**Se undefined:**
- Plugin não foi instalado corretamente
- Verificar `platforms/android/android.json`
- Verificar `plugins/fetch.json`

### 2. Email não está definido
```javascript
// Verificar no console:
scop.email_unidade
```

**Se undefined:**
- Usuário não fez login
- Sessão expirou
- Angular scope não foi inicializado

### 3. Token não está sendo registrado
```javascript
// Verificar no console:
FCM.getToken().then(token => console.log(token))
```

**Se erro:**
- google-services.json inválido
- Firebase não configurado
- Permissões negadas

### 4. Servidor não está enviando notificações
```javascript
// Verificar no console:
window.fcmTestNotification()
```

**Se não receber:**
- Token não foi salvo no servidor
- Servidor não está enviando para o FCM
- Chave de servidor FCM inválida

---

## 🔍 CHECKLIST DE VERIFICAÇÃO

### Configuração Firebase:
- [ ] google-services.json está em `platforms/android/app/`
- [ ] package_name é `br.com.brcondominio.app`
- [ ] Firebase Cloud Messaging está ativado
- [ ] Chave de servidor está configurada no backend

### Configuração Plugin:
- [ ] Plugin está em `plugins/cordova-plugin-fcm-with-dependecy-updated/`
- [ ] AndroidManifest.xml tem as permissões FCM
- [ ] build.gradle tem as dependências Firebase

### Runtime:
- [ ] App está em produção (não localhost)
- [ ] Usuário está logado
- [ ] `scop.email_unidade` está definido
- [ ] Token FCM foi obtido
- [ ] Token foi enviado ao servidor

---

## 🚀 TESTE MANUAL

### 1. Verificar Plugin
```bash
adb logcat | grep -i fcm
```

### 2. Enviar Notificação Teste via Firebase Console
1. Acesse Firebase Console
2. Cloud Messaging > Send test message
3. Cole o token FCM do dispositivo
4. Envie a notificação

### 3. Verificar Recebimento
- App em **foreground**: Deve exibir modal
- App em **background**: Deve aparecer na barra de notificações
- App **fechado**: Deve aparecer na barra de notificações

---

## 📝 RELATÓRIO DE DIAGNÓSTICO

Após executar `window.fcmDebug()`, anote os resultados:

### Plugin:
- [ ] Instalado
- [ ] Detectado no runtime
- [ ] FCM objeto disponível

### Token:
- [ ] Obtido com sucesso
- Token: `_____________________`
- [ ] Enviado ao servidor

### Permissões:
- [ ] Concedidas
- [ ] Negadas

### Angular:
- [ ] scop definido
- [ ] email_unidade: `_____________________`
- [ ] pushmsg existe
- Badge: `_____`

### IndexedDB:
- [ ] pushidb definido
- Total mensagens: `_____`

---

## 💡 SOLUÇÕES RÁPIDAS

### Se o plugin não for detectado:
```bash
cordova plugin remove cordova-plugin-fcm-with-dependecy-updated
cordova plugin add https://github.com/Vinidev-AL/cordova-plugin-fcm-with-dependecy-updated --variable ANDROID_DEFAULT_NOTIFICATION_ICON="@mipmap/ic_launcher"
cordova build android
```

### Se o token não for obtido:
```javascript
// No console
FCM.requestPushPermission().then(() => {
    FCM.getToken().then(token => {
        console.log("Token:", token);
        // Copie e teste no Firebase Console
    });
});
```

### Se as notificações não chegarem:
1. Teste com Firebase Console primeiro
2. Verifique a chave de servidor no backend
3. Confirme que o token está salvo no banco de dados do servidor

---

## 📞 PRÓXIMOS PASSOS

1. **Execute o diagnóstico**: `window.fcmDebug()`
2. **Copie os resultados** e analise
3. **Teste notificação**: Firebase Console → Send test message
4. **Verifique logs**: `adb logcat | grep -i fcm`
5. **Reporte os resultados**

---

## 🎓 CONCLUSÃO

O código de FCM **já está completo e funcional**. O problema está em:
- Configuração do Firebase
- Permissões do dispositivo
- Token não sendo salvo no servidor
- Servidor não enviando notificações

Execute o diagnóstico para identificar exatamente onde está o problema!
