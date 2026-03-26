pipeline {
    agent any

    stages {

        stage('Fix Git Safe Dir') {
            steps {
                sh 'git config --global --add safe.directory "*"'
            }
        }

        stage('Clean Workspace') {
            steps {
                deleteDir()
            }
        }

        stage('Clone Repo') {
            steps {
                sh 'git clone https://github.com/vikashsharma0707/Railway_Booking_App.git'
            }
        }

        stage('Check Files') {
            steps {
                sh 'ls -la'
            }
        }
    }
}