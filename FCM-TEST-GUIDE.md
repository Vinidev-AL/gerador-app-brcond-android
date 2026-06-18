# 📱 Guia Completo: Como Testar FCM no seu App

## 🚀 Métodos de Teste

### 1️⃣ **Teste no Console do Navegador (App Web/Emulador)**

1. **Abra o app** no navegador ou emulador
2. **Pressione F12** para abrir DevTools
3. **Vá para a aba Console**
4. **Execute o comando:**
   ```javascript
   runCompleteTest()
   ```

### 2️⃣ **Teste no Dispositivo Android via USB Debugging**

1. **Habilite USB Debugging** no Android
2. **Conecte o dispositivo** via USB
3. **No Chrome, acesse:** `chrome://inspect`
4. **Selecione seu dispositivo** e app
5. **Execute no console:**
   ```javascript
   runCompleteTest()
   ```

### 3️⃣ **Teste via Logcat (Android)**

```bash
# Monitorar logs do FCM
adb logcat | grep -i fcm

# Ou filtrar por sua aplicação
adb logcat | grep com.brcondominio.appbrcondominio
```

## 🔧 Comandos de Teste Disponíveis

### **Teste Básico de Disponibilidade**
```javascript
testFCMAvailability()
```

### **Obter Token FCM**
```javascript
getFCMToken()
```

### **Configurar Listener de Notificações**
```javascript
setupNotificationListener()
```

### **Verificar Permissões**
```javascript
checkNotificationPermissions()
```

### **Mostrar Informações do FCM**
```javascript
showFCMInfo()
```

### **Teste Completo (Recomendado)**
```javascript
runCompleteTest()
```

## 📋 O que Esperar nos Resultados

### ✅ **Teste Bem-sucedido:**
```
=== Teste de Disponibilidade do FCM ===
✅ Plugin FCM está disponível!
FCM Object: [object Object]

=== Verificando Permissões ===
✅ Permissões automáticas (Android)

=== Configurando Listener de Notificações ===
✅ Listener configurado com sucesso!

=== Obtendo Token FCM ===
✅ Token FCM obtido com sucesso:
Token: eXaMpLe_ToKeN_hErE_123456789...
Token length: 163
💾 Token salvo no localStorage
```

### ❌ **Problemas Comuns:**
```
❌ Plugin FCM NÃO está disponível!
```
**Solução:** Verificar se o plugin foi instalado corretamente

```
❌ Erro ao obter token FCM:
Error: SERVICE_NOT_AVAILABLE
```
**Solução:** Verificar configuração do google-services.json

## 🧪 Testando Notificações Push

### **1. Pelo Firebase Console:**
1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Selecione seu projeto
3. Vá em **Cloud Messaging**
4. Clique em **Send your first message**
5. Use o token obtido no teste

### **2. Via API REST (Postman/cURL):**
```bash
curl -X POST https://fcm.googleapis.com/fcm/send \
  -H "Authorization: key=YOUR_SERVER_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "TOKEN_OBTIDO_NO_TESTE",
    "notification": {
      "title": "Teste FCM",
      "body": "Notificação de teste funcionando!"
    },
    "data": {
      "custom_key": "custom_value"
    }
  }'
```

## 🔍 Verificação de Arquivos Importantes

### **1. Verificar google-services.json:**
```bash
# Deve existir em:
ls -la platforms/android/app/google-services.json
```

### **2. Verificar configuração no build.gradle:**
```bash
# Verificar se o plugin foi aplicado:
grep -r "google-services" platforms/android/
```

### **3. Verificar AndroidManifest.xml:**
```bash
# Verificar se as permissões FCM estão presentes:
grep -A 10 "FCMPluginActivity" platforms/android/app/src/main/AndroidManifest.xml
```

## 📱 Build e Teste Final

### **1. Build do APK:**
```bash
cordova build android
```

### **2. Instalar no dispositivo:**
```bash
# Via USB
adb install platforms/android/app/build/outputs/apk/debug/app-debug.apk

# Ou use o comando cordova
cordova run android
```

### **3. Teste em Produção:**
```bash
# Build de release
cordova build android --release
```

## 🆘 Solução de Problemas

### **Problema: Plugin não disponível**
```bash
# Verificar se está instalado
cordova plugin list | grep fcm

# Reinstalar se necessário
cordova plugin remove cordova-plugin-fcm-updated-2025
cordova plugin add ./cordova-plugin-fcm-updated
```

### **Problema: Erro no build**
```bash
# Limpar cache
cordova clean
rm -rf platforms/android
cordova platform add android
cordova prepare
```

### **Problema: Token não é gerado**
- Verificar se google-services.json está correto
- Verificar conexão com internet
- Verificar se o app está registrado no Firebase

## 📞 Teste de Debugging Avançado

### **Console.log personalizado:**
```javascript
// Adicione isso no seu app para debug
document.addEventListener('deviceready', function() {
    console.log('Device ready - testando FCM...');
    setTimeout(runCompleteTest, 2000);
}, false);
```

### **Teste manual via código:**
```javascript
// Adicione no seu controller Angular
$scope.testFCM = function() {
    if (typeof FCM !== 'undefined') {
        FCM.getToken(function(token) {
            alert('Token FCM: ' + token);
        });
    } else {
        alert('FCM não disponível');
    }
};
```

## 🎯 Checklist Final

- [ ] Plugin FCM instalado (`cordova plugin list`)
- [ ] Build bem-sucedido (`cordova build android`)
- [ ] google-services.json presente
- [ ] Teste no console executado
- [ ] Token FCM obtido
- [ ] Notificação de teste enviada
- [ ] Notificação recebida no app

## 📊 Monitoramento Contínuo

```javascript
// Para monitorar continuamente (adicione ao seu app)
setInterval(function() {
    if (typeof FCM !== 'undefined') {
        console.log('✅ FCM ativo');
    } else {
        console.log('❌ FCM inativo');
    }
}, 10000); // Verifica a cada 10 segundos
```

---

**🔥 Dica:** Execute `runCompleteTest()` sempre que quiser verificar o status completo do FCM!
