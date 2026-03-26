pipeline {
    agent any

    stages {

        stage('Clean Workspace') {
            steps {
                deleteDir()
            }
        }

        stage('Clone Repo') {
            steps {
                git branch: 'master',
                url: 'https://github.com/vikashsharma0707/Railway_Booking_App.git'
            }
        }

        stage('Check Files') {
            steps {
                sh 'ls -la'
            }
        }

        stage('Build Backend') {
            steps {
                sh 'cd server && echo "Backend Build Done"'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'cd client && echo "Frontend Build Done"'
            }
        }
    }
}