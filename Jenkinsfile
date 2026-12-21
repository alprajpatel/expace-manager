pipeline {
    agent any

    stages {
        stage('1. Checkout') {
            steps {
                checkout scm
                sh 'pwd && ls -la'
            }
        }

        stage('2. Verify Project Files') {
            steps {
                sh 'test -f Dockerfile && test -f docker-compose.yml && test -f package.json'
                echo 'Docker and Vite project files are present.'
            }
        }

        stage('3. Manual Deploy Note') {
            steps {
                echo 'Run docker compose up -d --build on Windows PowerShell for this learning run.'
            }
        }
    }
}