/*
 * FCM Debug - Diagnóstico completo de Push Notifications
 * Execute: window.fcmDebug() no console do Chrome DevTools via chrome://inspect
 */

window.fcmDebug = function () {
    console.log("=".repeat(80));
    console.log("FCM DIAGNÓSTICO COMPLETO");
    console.log("=".repeat(80));

    // 1. Verificar Plugin
    console.log("\n1. PLUGIN FCM:");
    console.log("   - Plugin instalado:", typeof plugins !== 'undefined' && typeof plugins["cordova-plugin-fcm-with-dependecy-updated"] !== "undefined" ? "✅ SIM" : "❌ NÃO");
    console.log("   - FCM disponível:", typeof FCM !== 'undefined' ? "✅ SIM" : "❌ NÃO");
    console.log("   - FCMPlugin disponível:", typeof FCMPlugin !== 'undefined' ? "✅ SIM" : "❌ NÃO");

    if (typeof plugins !== 'undefined') {
        console.log("   - Plugins instalados:", Object.keys(plugins));
    }

    // 2. Verificar Device
    console.log("\n2. DEVICE INFO:");
    if (typeof device !== 'undefined') {
        console.log("   - Platform:", device.platform);
        console.log("   - Model:", device.model);
        console.log("   - UUID:", device.uuid);
        console.log("   - Name:", device.name);
        console.log("   - Version:", device.version);
    } else {
        console.log("   ❌ Device não disponível");
    }

    // 3. Verificar Angular Scope
    console.log("\n3. ANGULAR SCOPE:");
    if (typeof scop !== 'undefined') {
        console.log("   - scop definido:", "✅ SIM");
        console.log("   - scop.email_unidade:", scop.email_unidade || "❌ NÃO DEFINIDO");
        console.log("   - scop.appMobileLoaded:", scop.appMobileLoaded ? "✅ SIM" : "❌ NÃO");
        console.log("   - scop.pushmsg existe:", typeof scop.pushmsg !== 'undefined' ? "✅ SIM" : "❌ NÃO");
        if (scop.pushmsg) {
            console.log("   - Quantidade de mensagens:", scop.pushmsg.length);
        }
        console.log("   - scop.badge:", scop.badge || 0);
    } else {
        console.log("   ❌ scop não está definido");
    }

    // 4. Verificar IndexedDB
    console.log("\n4. INDEXEDDB:");
    if (typeof pushidb !== 'undefined') {
        console.log("   - pushidb definido:", "✅ SIM");

        // Tenta contar mensagens
        try {
            if (typeof scop !== 'undefined' && scop.email_unidade) {
                var req = pushidb.count("MSGS", "email", ydn.db.KeyRange.only(scop.email_unidade));
                req.done(function (count) {
                    console.log("   - Total de mensagens no DB:", count);
                });
                req.fail(function (error) {
                    console.log("   ❌ Erro ao contar mensagens:", error);
                });
            }
        } catch (e) {
            console.log("   ❌ Erro ao acessar pushidb:", e.message);
        }
    } else {
        console.log("   ❌ pushidb não está definido");
    }

    // 5. Verificar FCM Token
    console.log("\n5. FCM TOKEN:");
    if (typeof FCM !== 'undefined') {
        FCM.getToken().then(function (token) {
            console.log("   ✅ Token FCM obtido:");
            console.log("   ", token);
        }).catch(function (error) {
            console.log("   ❌ Erro ao obter token:", error);
        });
    } else {
        console.log("   ❌ FCM não disponível");
    }

    // 6. Verificar Permissões
    console.log("\n6. PERMISSÕES:");
    if (typeof FCM !== 'undefined' && typeof FCM.requestPushPermission === 'function') {
        FCM.requestPushPermission().then(function (hasPermission) {
            console.log("   - Permissão push:", hasPermission ? "✅ CONCEDIDA" : "❌ NEGADA");
        }).catch(function (error) {
            console.log("   ❌ Erro ao verificar permissão:", error);
        });
    } else {
        console.log("   ❌ FCM.requestPushPermission não disponível");
    }

    // 7. Verificar Listeners
    console.log("\n7. LISTENERS FCM:");
    if (typeof FCM !== 'undefined' && FCM.eventTarget) {
        console.log("   - FCM.eventTarget existe:", "✅ SIM");

        // Verifica se há listeners registrados
        var hasNotificationListener = false;
        var hasTokenRefreshListener = false;

        try {
            // Tenta detectar listeners (pode não funcionar em todas as versões)
            console.log("   - Verificando listeners ativos...");
        } catch (e) {
            console.log("   - Não foi possível verificar listeners:", e.message);
        }
    } else {
        console.log("   ❌ FCM.eventTarget não existe");
    }

    // 8. Testar Funções
    console.log("\n8. FUNÇÕES DISPONÍVEIS:");
    console.log("   - setupListeners:", typeof setupListeners === 'function' ? "✅ SIM" : "❌ NÃO");
    console.log("   - logFCMToken:", typeof logFCMToken === 'function' ? "✅ SIM" : "❌ NÃO");
    console.log("   - setupOnNotification:", typeof setupOnNotification === 'function' ? "✅ SIM" : "❌ NÃO");
    console.log("   - addToDB:", typeof addToDB === 'function' ? "✅ SIM" : "❌ NÃO");
    console.log("   - pushAngular:", typeof pushAngular === 'function' ? "✅ SIM" : "❌ NÃO");
    console.log("   - syncPushTable:", typeof syncPushTable === 'function' ? "✅ SIM" : "❌ NÃO");

    // 9. Testar Conectividade
    console.log("\n9. CONECTIVIDADE:");
    console.log("   - Online:", navigator.onLine ? "✅ SIM" : "❌ NÃO");
    console.log("   - RemoteURL:", typeof RemoteURL !== 'undefined' ? RemoteURL : "❌ NÃO DEFINIDO");

    // 10. Verificar google-services.json
    console.log("\n10. CONFIGURAÇÃO:");
    console.log("   - AppMobile:", typeof AppMobile !== 'undefined' ? AppMobile : "❌ NÃO DEFINIDO");

    console.log("\n" + "=".repeat(80));
    console.log("FIM DO DIAGNÓSTICO");
    console.log("=".repeat(80));

    return "Diagnóstico completo! Veja o console acima.";
};

// Função para testar envio de notificação
window.fcmTestNotification = function () {
    console.log("Testando envio de notificação...");

    if (typeof butaoTestePush === 'function') {
        butaoTestePush();
        console.log("✅ Solicitação de teste enviada ao servidor");
    } else {
        console.log("❌ Função butaoTestePush não disponível");
    }
};

// Função para forçar sincronização
window.fcmForceSync = function () {
    console.log("Forçando sincronização...");

    if (typeof syncPushTable === 'function') {
        syncPushTable();
        console.log("✅ Sincronização iniciada");
    } else {
        console.log("❌ Função syncPushTable não disponível");
    }
};

// Função para forçar re-registro do token
window.fcmReRegister = function () {
    console.log("Forçando re-registro do token FCM...");

    if (typeof logFCMToken === 'function') {
        logFCMToken();
        console.log("✅ Re-registro iniciado");
    } else {
        console.log("❌ Função logFCMToken não disponível");
    }
};

console.log("FCM Debug carregado! Use:");
console.log("  - window.fcmDebug() para diagnóstico completo");
console.log("  - window.fcmTestNotification() para testar notificação");
console.log("  - window.fcmForceSync() para forçar sincronização");
console.log("  - window.fcmReRegister() para re-registrar token");
