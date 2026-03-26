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

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t vikashsharma0707/railway-backend:latest ./server'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t vikashsharma0707/railway-frontend:latest ./client'
            }
        }

        stage('Docker Login') {
            steps {
                sh 'echo $DOCKERHUB_CREDENTIALS_PSW | docker login -u $DOCKERHUB_CREDENTIALS_USR --password-stdin'
            }
        }

        stage('Push Images') {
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