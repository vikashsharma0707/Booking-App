pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = credentials('dockerhub-credentials')
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'master', 
                    url: 'https://github.com/vikashsharma0707/Railway_Booking_App.git'
            }
        }

        stage('Build Backend Docker Image') {
            steps {
                bat 'docker build -t vikashsharma0707/railway-backend:latest ./server'
            }
        }

        stage('Build Frontend Docker Image') {
            steps {
                bat 'docker build -t vikashsharma0707/railway-frontend:latest ./client'
            }
        }

        stage('Login to Docker Hub') {
            steps {
                bat 'echo %DOCKERHUB_CREDENTIALS_PSW% | docker login -u %DOCKERHUB_CREDENTIALS_USR% --password-stdin'
            }
        }

        stage('Push Images to Docker Hub') {
            steps {
                bat 'docker push vikashsharma0707/railway-backend:latest'
                bat 'docker push vikashsharma0707/railway-frontend:latest'
            }
        }
    }

    post {
        always {
            bat 'docker logout'
        }
    }
}