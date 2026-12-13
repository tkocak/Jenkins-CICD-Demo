
pipeline {

    agent any

    options {
        skipDefaultCheckout(true)
    }

    environment {
        IMAGE_NAME = 'jenkins-cicd-demo'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'STAGE 1: GitHub kodlari aliniyor...'
                checkout scm
                sh 'ls -la'
                echo 'STAGE 1: Checkout tamamlandi.'
            }
        }

        stage('Build') {
            steps {
                echo 'STAGE 2: Docker image olusturuluyor...'

                sh '''
                    docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} .
                '''

                sh 'docker images jenkins-cicd-demo'

                echo 'STAGE 2: Docker image basariyla olusturuldu.'
            }
        }

        stage('Test') {
            steps {
                echo 'STAGE 3: Testler calistiriliyor...'

                sh '''
                    docker build \
                    -f Dockerfile.test \
                    -t jenkins-cicd-demo-test:${BUILD_NUMBER} .
                '''

                sh '''
                    docker run --rm \
                    jenkins-cicd-demo-test:${BUILD_NUMBER}
                '''

                echo 'STAGE 3: Testler basariyla tamamlandi.'
            }
        }

        stage('Deploy') {
            steps {
                echo 'STAGE 4: Kubernetes deployment basliyor...'

                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DH_USER',
                        passwordVariable: 'DH_TOKEN'
                    )
                ]) {

                    sh '''
                        set -e

                        IMAGE="$DH_USER/jenkins-cicd-demo:$BUILD_NUMBER"

                        echo "$DH_TOKEN" | docker login \
                            -u "$DH_USER" \
                            --password-stdin

                        docker tag \
                            jenkins-cicd-demo:$BUILD_NUMBER \
                            "$IMAGE"

                        docker push "$IMAGE"

                        docker logout

                        sed "s|IMAGE_PLACEHOLDER|$IMAGE|g" \
                            deployment.yml | kubectl apply -f -

                        kubectl apply -f service.yml

                        kubectl rollout status \
                            deployment/jenkins-demo-app \
                            -n devops-egitim \
                            --timeout=300s

                        kubectl get pods -n devops-egitim
                    '''
                }

                echo 'STAGE 4: Kubernetes deployment tamamlandi.'
            }
        }
    }

    post {
        success {
            echo 'PIPELINE SUCCESS: Tum stage islemleri basarili.'
        }

        failure {
            echo 'PIPELINE FAILED: Console Output loglarini kontrol edin.'
        }
    }
}

