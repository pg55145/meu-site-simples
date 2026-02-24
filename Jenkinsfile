// Jenkinsfile - Pipeline Simples para Site Estático
pipeline {
    agent any
    
    environment {
        // Versão baseada no número do build
        VERSION = "1.0.${BUILD_NUMBER}"
    }
    
    stages {
        stage('Preparação') {
            steps {
                echo '📁 Preparando ambiente...'
                script {
                    // Criar diretório para o build
                    sh 'mkdir -p build'
                }
            }
        }
        
        stage('Checkout') {
            steps {
                echo '📥 Buscando código do repositório...'
                // Se estiver usando Git
                // git 'https://github.com/seu-usuario/meu-site-simples.git'
                
                // Se já estiver no workspace, só listar arquivos
                sh 'ls -la'
            }
        }
        
        stage('Build') {
            steps {
                echo '🔧 Preparando arquivos para deploy...'
                script {
                    // Copiar arquivos para pasta de build
                    sh '''
                        cp index.html build/
                        cp style.css build/
                        cp script.js build/
                        
                        # Injetar número do build no script.js
                        sed -i "s/BUILD_NUMBER/${BUILD_NUMBER}/g" build/script.js
                        sed -i "s/VERSION/${VERSION}/g" build/script.js
                    '''
                }
            }
        }
        
        stage('Teste') {
            steps {
                echo '🧪 Testando arquivos...'
                script {
                    // Verificar se os arquivos existem
                    sh '''
                        test -f build/index.html && echo "✅ index.html OK"
                        test -f build/style.css && echo "✅ style.css OK"
                        test -f build/script.js && echo "✅ script.js OK"
                    '''
                }
            }
        }
        
        stage('Deploy') {
            steps {
                echo '🚀 Deploy do site...'
                script {
                    // Opção 1: Deploy local
                    sh '''
                        mkdir -p /var/www/html/meu-site
                        cp -r build/* /var/www/html/meu-site/
                        echo "✅ Site disponível em: /var/www/html/meu-site/"
                    '''
                    
                    // Opção 2: Deploy via Docker (Nginx)
                    sh '''
                        cat > Dockerfile << EOF
FROM nginx:alpine
COPY build/ /usr/share/nginx/html/
EXPOSE 80
EOF
                        docker build -t meu-site:${VERSION} .
                        docker stop meu-site || true
                        docker rm meu-site || true
                        docker run -d -p 8081:80 --name meu-site meu-site:${VERSION}
                        echo "✅ Site rodando em: http://localhost:8081"
                    '''
                }
            }
        }
    }
    
    post {
        success {
            echo '🎉 Pipeline executado com sucesso!'
            echo "📦 Versão: ${VERSION}"
            
            // Notificação simples (opcional)
            emailext(
                to: 'seu-email@exemplo.com',
                subject: "✅ Build ${VERSION} concluído",
                body: "Seu site foi buildado com sucesso!"
            )
        }
        failure {
            echo '❌ Pipeline falhou!'
            emailext(
                to: 'seu-email@exemplo.com',
                subject: "❌ Build ${VERSION} falhou",
                body: "Ocorreu um erro no build. Verifique os logs."
            )
        }
        always {
            echo '🏁 Pipeline finalizado'
        }
    }
}
