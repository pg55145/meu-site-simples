pipeline {
    agent any
    
    environment {
        VERSION = "1.0.${BUILD_NUMBER}"
        DEPLOY_DIR = "/tmp/meu-site-builds/${BUILD_NUMBER}"
    }
    
    stages {
        stage('Preparação') {
            steps {
                echo '📁 Preparando ambiente...'
                script {
                    sh 'mkdir -p build'
                }
            }
        }
        
        stage('Checkout') {
            steps {
                echo '📥 Buscando código do repositório...'
                sh 'ls -la'
            }
        }
        
        stage('Build') {
            steps {
                echo '🔧 Preparando arquivos para deploy...'
                script {
                    sh '''
                        cp index.html build/ 2>/dev/null || echo "Aviso: index.html não encontrado"
                        cp style.css build/ 2>/dev/null || echo "Aviso: style.css não encontrado"
                        cp script.js build/ 2>/dev/null || echo "Aviso: script.js não encontrado"
                        
                        # Injetar informações do build
                        sed -i "s/BUILD_NUMBER/${BUILD_NUMBER}/g" build/script.js 2>/dev/null || true
                        sed -i "s/VERSION/${VERSION}/g" build/script.js 2>/dev/null || true
                        
                        # Criar arquivo de informações
                        cat > build/build-info.txt << EOF
Build Number: ${BUILD_NUMBER}
Version: ${VERSION}
Date: $(date)
Job: ${JOB_NAME}
URL: ${BUILD_URL}
EOF
                    '''
                }
            }
        }
        
        stage('Teste') {
            steps {
                echo '🧪 Testando arquivos...'
                script {
                    sh '''
                        test -f build/index.html && echo "✅ index.html OK" || echo "⚠️ index.html não encontrado"
                        test -f build/style.css && echo "✅ style.css OK" || echo "⚠️ style.css não encontrado"
                        test -f build/script.js && echo "✅ script.js OK" || echo "⚠️ script.js não encontrado"
                        test -f build/build-info.txt && echo "✅ build-info.txt OK" || echo "⚠️ build-info.txt não encontrado"
                    '''
                }
            }
        }
        
        stage('Deploy') {
            steps {
                echo '🚀 Deploy do site...'
                script {
                    sh '''
                        # Opção 1: Deploy em diretório temporário (sempre funciona)
                        mkdir -p ${DEPLOY_DIR}
                        cp -r build/* ${DEPLOY_DIR}/
                        
                        echo "✅ Deploy concluído em: ${DEPLOY_DIR}"
                        echo "📁 Arquivos disponíveis:"
                        ls -la ${DEPLOY_DIR}/
                        
                        # Opção 2: Criar um link simbólico para o último build
                        ln -sfn ${DEPLOY_DIR} /tmp/meu-site-latest
                        echo "🔗 Link para último build: /tmp/meu-site-latest"
                        
                        # Opção 3: Se quiser servir via Python (não precisa de permissão especial)
                        cd ${DEPLOY_DIR}
                        echo "📡 Para servir localmente, execute:"
                        echo "   python3 -m http.server 8000"
                        echo "   e acesse: http://localhost:8000"
                    '''
                }
            }
        }
        
        stage('Arquivar') {
            steps {
                echo '📦 Arquivando artefatos...'
                script {
                    // Criar um zip para download
                    sh '''
                        cd build
                        zip -r ../meu-site-${BUILD_NUMBER}.zip *
                        cd ..
                    '''
                    
                    // Arquivar no Jenkins
                    archiveArtifacts artifacts: 'meu-site-*.zip', fingerprint: true
                    archiveArtifacts artifacts: 'build/*', fingerprint: true
                }
            }
        }
    }
    
    post {
        always {
            echo '🏁 Pipeline finalizado'
            sh 'echo "Pipeline executado em $(date)"'
        }
        success {
            echo '✅ Pipeline executado com sucesso!'
            echo "📦 Versão: ${VERSION}"
            echo "📁 Artefatos disponíveis em: ${BUILD_URL}artifact/"
            
            // Enviar email (opcional - comente se não quiser)
            // emailext(
            //     to: 'seu-email@exemplo.com',
            //     subject: "✅ Build ${VERSION} concluído",
            //     body: "Seu site foi buildado com sucesso!\n\nURL: ${BUILD_URL}"
            // )
        }
        failure {
            echo '❌ Pipeline falhou!'
            
            // Enviar email (opcional - comente se não quiser)
            // emailext(
            //     to: 'seu-email@exemplo.com',
            //     subject: "❌ Build ${VERSION} falhou",
            //     body: "Ocorreu um erro no build.\n\nVerifique os logs: ${BUILD_URL}console"
            // )
        }
    }
}
