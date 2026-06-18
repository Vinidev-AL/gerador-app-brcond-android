#!/usr/bin/env node

/**
 * Hook para corrigir a versão do Google Services Plugin
 * Este hook é executado após a preparação da plataforma Android
 */

const fs = require('fs');
const path = require('path');

module.exports = function (context) {
    console.log('🔧 Hook: Corrigindo Google Services versão para 4.4.2...');

    const platformRoot = path.join(context.opts.projectRoot, 'platforms', 'android');
    const configPath = path.join(platformRoot, 'cdv-gradle-config.json');

    if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

        // Atualizar versão do Google Services
        if (config.GRADLE_PLUGIN_GOOGLE_SERVICES_VERSION !== '4.4.2') {
            console.log(`   Alterando Google Services de ${config.GRADLE_PLUGIN_GOOGLE_SERVICES_VERSION} para 4.4.2`);
            config.GRADLE_PLUGIN_GOOGLE_SERVICES_VERSION = '4.4.2';
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
            console.log('   ✅ cdv-gradle-config.json atualizado!');
        } else {
            console.log('   ✅ Versão já correta (4.4.2)');
        }
    } else {
        console.log('   ⚠️  cdv-gradle-config.json não encontrado');
    }
};
