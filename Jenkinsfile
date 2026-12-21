pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Image') {
            steps {
                bat 'docker compose build'
            }
        }

        stage('Deploy Container') {
            steps {
                bat 'docker compose up -d --remove-orphans'
            }
        }
    }

    post {
        success {
            echo 'expace-manager built and deployed successfully!'
        }
        failure {
            echo 'Build failed. Check Console Output for details.'
        }
    }
}