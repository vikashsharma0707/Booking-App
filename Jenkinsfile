pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = credentials('dockerhub-credentials')
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main', 
                    url: 'https://github.com/vikashsharma0707/Railway_Booking_App.git'
            }
        }

        stage('Build Backend Docker Image') {
            steps {
                sh 'docker build -t vikashsharma0707/railway-backend -f Dockerfile.server ./server'
            }
        }

        stage('Build Frontend Docker Image') {
            steps {
                sh 'docker build -t vikashsharma0707/railway-frontend -f Dockerfile.client ./client'
            }
        }

        stage('Login to Docker Hub') {
            steps {
                sh 'echo $DOCKERHUB_CREDENTIALS_PSW | docker login -u $DOCKERHUB_CREDENTIALS_USR --password-stdin'
            }
        }

        stage('Push Images to Docker Hub') {
            steps {
                sh 'docker push vikashsharma0707/railway-backend:latest'
                sh 'docker push vikashsharma0707/railway-frontend:latest'
            }
        }
    }

    post {
        always {
            sh 'docker logout'
        }
    }
}