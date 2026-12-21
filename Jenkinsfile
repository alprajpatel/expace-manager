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
                sh 'docker compose build'
            }
        }

        stage('3. Deploy App') {
            steps {
                sh 'docker compose up -d --remove-orphans'
            }
        }
    }
}