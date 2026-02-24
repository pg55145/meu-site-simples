function mostrarMensagem() {
    alert('🚀 Olá! Este site foi construído pelo Jenkins!');
}

// Mostrar informações do build
document.getElementById('build-info').innerHTML = `
    <strong>Informações do Build:</strong><br>
    Build: #${BUILD_NUMBER}<br>
    Data: ${new Date().toLocaleString('pt-BR')}<br>
    Versão: ${VERSION || '1.0.0'}
`;
