/**
 * Teste de FCM - Firebase Cloud Messaging
 * Cole este código no console do navegador ou adicione em um arquivo JS do seu app
 */

// 1. Verificar se o plugin FCM está disponível
function testFCMAvailability() {
    console.log("=== Teste de Disponibilidade do FCM ===");
    
    if (typeof FCM !== 'undefined') {
        console.log("✅ Plugin FCM está disponível!");
        console.log("FCM Object:", FCM);
        return true;
    } else {
        console.log("❌ Plugin FCM NÃO está disponível!");
        console.log("Verifique se o plugin foi instalado corretamente.");
        return false;
    }
}

// 2. Obter o token FCM
function getFCMToken() {
    console.log("=== Obtendo Token FCM ===");
    
    if (typeof FCM === 'undefined') {
        console.log("❌ FCM não está disponível!");
        return;
    }
    
    FCM.getToken(function(token) {
        console.log("✅ Token FCM obtido com sucesso:");
        console.log("Token:", token);
        console.log("Token length:", token.length);
        
        // Salvar token no localStorage para referência
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('fcm_token', token);
            console.log("💾 Token salvo no localStorage");
        }
    }, function(error) {
        console.log("❌ Erro ao obter token FCM:");
        console.log("Error:", error);
    });
}

// 3. Configurar listener de notificações
function setupNotificationListener() {
    console.log("=== Configurando Listener de Notificações ===");
    
    if (typeof FCM === 'undefined') {
        console.log("❌ FCM não está disponível!");
        return;
    }
    
    FCM.onNotification(function(data) {
        console.log("🔔 Notificação recebida:");
        console.log("Data:", data);
        console.log("Tipo:", data.wasTapped ? "Tapped" : "Background");
        
        if (data.title) console.log("Título:", data.title);
        if (data.body) console.log("Corpo:", data.body);
        if (data.payload) console.log("Payload:", data.payload);
    }, function(error) {
        console.log("❌ Erro ao configurar listener:");
        console.log("Error:", error);
    }, function(success) {
        console.log("✅ Listener configurado com sucesso!");
    });
}

// 4. Verificar permissões de notificação
function checkNotificationPermissions() {
    console.log("=== Verificando Permissões ===");
    
    if (typeof FCM === 'undefined') {
        console.log("❌ FCM não está disponível!");
        return;
    }
    
    // Para Android, normalmente as permissões são concedidas automaticamente
    // Para iOS, pode ser necessário solicitar explicitamente
    if (typeof FCM.requestPushPermission === 'function') {
        FCM.requestPushPermission(function(granted) {
            console.log("Permissão concedida:", granted);
        });
    } else {
        console.log("✅ Permissões automáticas (Android)");
    }
}

// 5. Teste completo do FCM
function runCompleteTest() {
    console.log("🚀 Iniciando teste completo do FCM...");
    console.log("=======================================");
    
    // Aguardar um pouco para garantir que o device está pronto
    setTimeout(function() {
        if (testFCMAvailability()) {
            checkNotificationPermissions();
            setupNotificationListener();
            getFCMToken();
            
            console.log("=======================================");
            console.log("✅ Teste completo finalizado!");
            console.log("📋 Próximos passos:");
            console.log("1. Copie o token gerado");
            console.log("2. Use-o para enviar notificações de teste");
            console.log("3. Teste o recebimento de notificações");
        }
    }, 1000);
}

// 6. Função para exibir informações úteis
function showFCMInfo() {
    console.log("=== Informações do FCM ===");
    console.log("Plugin instalado:", typeof FCM !== 'undefined' ? "✅ Sim" : "❌ Não");
    
    if (typeof localStorage !== 'undefined') {
        const savedToken = localStorage.getItem('fcm_token');
        if (savedToken) {
            console.log("Token salvo:", savedToken);
        }
    }
    
    console.log("Device ready:", typeof device !== 'undefined' ? "✅ Sim" : "❌ Não");
    console.log("Cordova ready:", typeof cordova !== 'undefined' ? "✅ Sim" : "❌ Não");
}

// =======================================
// INSTRUÇÕES DE USO:
// =======================================
console.log("📱 Teste FCM carregado!");
console.log("Comandos disponíveis:");
console.log("• testFCMAvailability() - Verificar se FCM está disponível");
console.log("• getFCMToken() - Obter token FCM");
console.log("• setupNotificationListener() - Configurar listener");
console.log("• checkNotificationPermissions() - Verificar permissões");
console.log("• runCompleteTest() - Executar teste completo");
console.log("• showFCMInfo() - Mostrar informações");
console.log("");
console.log("👆 Execute 'runCompleteTest()' para testar tudo de uma vez");
