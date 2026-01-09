#!/usr/bin/env node

/**
 * Script para configurar Git e preparar para GitHub
 * Execute: node setup-git.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function execCommand(command, options = {}) {
  try {
    const output = execSync(command, { 
      encoding: 'utf8', 
      stdio: 'inherit',
      ...options 
    });
    return { success: true, output };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function checkGitInstalled() {
  console.log('🔍 Verificando se Git está instalado...');
  const result = execCommand('git --version', { stdio: 'pipe' });
  if (!result.success) {
    console.error('❌ Git não está instalado. Por favor, instale o Git primeiro.');
    process.exit(1);
  }
  console.log('✅ Git está instalado\n');
}

function initGit() {
  console.log('📦 Verificando repositório Git...');
  
  if (fs.existsSync(path.join(process.cwd(), '.git'))) {
    console.log('✅ Repositório Git já inicializado\n');
    execCommand('git status');
  } else {
    console.log('📦 Inicializando repositório Git...');
    const result = execCommand('git init');
    if (result.success) {
      console.log('✅ Repositório Git inicializado\n');
    }
  }
}

function checkEnvFiles() {
  console.log('🔒 Verificando proteção de arquivos sensíveis...');
  
  const envFiles = ['.env', '.env.local', '.env.development.local', '.env.production.local'];
  const found = envFiles.filter(file => fs.existsSync(path.join(process.cwd(), file)));
  
  if (found.length > 0) {
    console.log(`⚠️  Arquivos .env encontrados: ${found.join(', ')}`);
    console.log('   (Estes arquivos estão protegidos pelo .gitignore)\n');
  } else {
    console.log('✅ Nenhum arquivo .env encontrado (esperado para projeto exemplo)\n');
  }
}

function addFiles() {
  console.log('📝 Adicionando arquivos ao staging...');
  const result = execCommand('git add .');
  if (result.success) {
    console.log('✅ Arquivos adicionados\n');
  }
}

function showStatus() {
  console.log('📋 Status dos arquivos:');
  execCommand('git status --short');
  console.log('');
}

function createCommit() {
  console.log('💾 Criando commit...\n');
  
  const message = `feat: Landing page Bora Trincar - Projeto de exemplo para portfólio

- Landing page profissional desenvolvida com Next.js 15
- React 18, TypeScript, TailwindCSS e Framer Motion
- Design responsivo e otimizado para SEO
- Sistema de tracking configurável
- Captura de leads via API
- Todos os dados sensíveis protegidos via variáveis de ambiente`;

  const result = execCommand(`git commit -m "${message}"`);
  
  if (result.success) {
    console.log('\n✅ Commit criado com sucesso!\n');
    return true;
  } else {
    console.log('\n⚠️  Erro ao criar commit. Verifique os erros acima.\n');
    return false;
  }
}

function checkRemote() {
  try {
    const output = execSync('git remote -v', { encoding: 'utf8', stdio: 'pipe' });
    if (output.trim()) {
      console.log('📡 Repositório remoto configurado:');
      console.log(output);
      return true;
    }
  } catch (error) {
    // Sem remote configurado
  }
  
  console.log('📡 Nenhum repositório remoto configurado.\n');
  console.log('📋 Para conectar ao GitHub, execute:');
  console.log('   git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git');
  console.log('   git branch -M main');
  console.log('   git push -u origin main');
  console.log('\n   (Substitua SEU_USUARIO pelo seu username do GitHub)\n');
  return false;
}

// Executar sequência
console.log('🚀 Configurando Git para o projeto Bora Trincar\n');
console.log('=' .repeat(50));
console.log('');

checkGitInstalled();
initGit();
checkEnvFiles();
addFiles();
showStatus();

// Perguntar se quer fazer commit
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Deseja fazer o commit agora? (s/n) ', (answer) => {
  if (answer.toLowerCase() === 's' || answer.toLowerCase() === 'sim') {
    if (createCommit()) {
      const hasRemote = checkRemote();
      if (hasRemote) {
        readline.question('\nDeseja fazer push agora? (s/n) ', (pushAnswer) => {
          if (pushAnswer.toLowerCase() === 's' || pushAnswer.toLowerCase() === 'sim') {
            console.log('\n🚀 Fazendo push...\n');
            execCommand('git branch -M main');
            const pushResult = execCommand('git push -u origin main');
            if (!pushResult.success) {
              console.log('\n⚠️  Erro ao fazer push. Verifique se o repositório remoto está configurado corretamente.');
              console.log('   Execute: git remote add origin https://github.com/SEU_USUARIO/bora-trincar.git');
            }
          }
          readline.close();
        });
      } else {
        readline.close();
      }
    } else {
      readline.close();
    }
  } else {
    console.log('\n⏸️  Commit cancelado. Execute manualmente quando estiver pronto.\n');
    readline.close();
  }
});

