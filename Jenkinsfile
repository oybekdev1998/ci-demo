pipeline {
    agent any

    environment {
        IMAGE = 'oybekdev1998/ci-demo'
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Install') {
            steps {
                sh 'docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$WORKSPACE":/app -w /app node:20-alpine npm ci'
            }
        }
        stage('Lint') {
            steps {
                sh 'docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$WORKSPACE":/app -w /app node:20-alpine npm run lint'
            }
        }
        stage('Unit tests') {
            steps {
                sh 'docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$WORKSPACE":/app -w /app node:20-alpine npm test'
            }
        }
        stage('Build image') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
            }
        }
        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub',
                                 usernameVariable: 'DH_USER',
                                 passwordVariable: 'DH_TOKEN')]) {
                    sh 'echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin'
                    sh 'docker push $IMAGE:$BUILD_NUMBER'
                    sh 'docker push $IMAGE:latest'
                }
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f ci-demo-app || true'
                sh 'docker run -d --name ci-demo-app -p 3000:3000 $IMAGE:latest'
            }
        }
        stage('Smoke test') {
            steps {
                sh 'sleep 3 && curl -fsS http://localhost:3000'
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
    }
}