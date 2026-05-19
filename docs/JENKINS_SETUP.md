# Jenkins Setup Steps

## 1. Install Jenkins on Ubuntu

```bash
sudo apt update
sudo apt install -y openjdk-17-jdk
curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
sudo apt update
sudo apt install -y jenkins
sudo systemctl start jenkins
sudo systemctl enable jenkins
```

Open: `http://<server-ip>:8080`

Initial password:
```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

## 2. Install Required Plugins

- Git
- Pipeline
- Docker Pipeline (optional)
- GitHub Integration (optional)

## 3. Install Docker on Jenkins Server

Jenkins user must run Docker:

```bash
sudo usermod -aG docker jenkins
sudo systemctl restart jenkins
```

## 4. Create Pipeline Job

1. **New Item** → name: `taskflow-pipeline` → **Pipeline**
2. **Pipeline** section:
   - Definition: **Pipeline script from SCM**
   - SCM: **Git**
   - Repository URL: your GitHub repo
   - Branch: `*/main`
   - Script Path: `Jenkinsfile`
3. Save → **Build Now**

## 5. GitHub Webhook (Optional)

1. GitHub repo → Settings → Webhooks → Add webhook
2. Payload URL: `http://<jenkins-ip>:8080/github-webhook/`
3. Event: Push
4. Jenkins job → Build Triggers → **GitHub hook trigger**

## 6. Environment Variables in Jenkins

Manage Jenkins → Credentials → Add:
- `JWT_SECRET` (if needed in pipeline)

## Verify Pipeline

After build, check:
- Console Output shows all stages green
- `docker ps` shows taskflow containers running
