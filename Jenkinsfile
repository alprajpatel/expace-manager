pipeline {
    agent any

    stages {
        stage('1. Checkout') {
            steps {
                checkout scm
                echo 'Code pulled from GitHub successfully!'
            }
        }

        stage('2. Build Image') {
            steps {
                bat 'docker compose build'
            }
        }

        stage('3. Deploy App') {
            steps {
                bat 'docker compose up -d --remove-orphans'
            }
        }
    }
}