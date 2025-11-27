# Web app Starter

This project was created with the purpose of acting as a base for other projects. It has most things I usually need already configured (Tailwind, PrimeNG) and a neutral theme. Not only that, but it already has a Dockerfile and a Jenkinsfile tailored for my particular setup.

The following versions, libraries and configs were used to create this project:
- Angular CLI version 20.3.9
- NodeJS version 24.11.0
- standalone components
- SCSS instead of CSS
- PrimeNG + Tailwind

For CI/CD, I use a self-hosted Jenkins instance, hence the Jenkinsfile found in this project. The dockerfile builds the project based on the config found in `angular.json`. However, one thing to note is that, for the production configuration, `environment.ts` is replaced with `environment.prod.ts`. 

This repo can be forked or cloned and be used in order to build a proper website. However, the following steps must be followed:

### 1. Fork or clone the repo

Forking is easier and usually more straightforward. On the other hand, if the repo is cloned, the remote origin has to be changed before pushing:

```
git remote remove origin
git remote add origin <new-repo-url>
git push origin master
```

### 2. Change project name

There are multiple places in this project where the name of the project should be changed. These can all be found by searching in the entire project for "starter-webapp". This is (hopefully) a comprehensive list:

- change the image name (and the user) in `Jenkinsfile`: **IMAGE_NAME = 'gonemesis/beamful'**
- change the name in `package.json`
- change the name in `package-lock.json`
- change the project name in `angular.json`
- change build targets in `angular.json`
- change the build folder in `Dockerfile`
- change title in `index.html`
- (optional) change server name in `nginx.conf`

### 3. Configure Jenkins

For CI/CD to work the following things must be done in the Jenkins instance:

- Add a new pipeline
- Configure it: 
  - discard old builds (optional)
  - Triggers -> GitHub hook trigger for GITScm polling
  - Pipeline -> Pipeline script from SCM -> Git -> repo url and credentials
  - Branches to build -> */master
- Go to the GitHub remote repo -> settings -> Webhooks -> Add webhook
- Configure the Webhook
  - Payload URL: https://jenkins-url-example.com/github-webhook/
  - Content type: application/json
  - (optional) Configure a secret (must also be configured in Jenkins)
  - Just the push event
  - Set it to active
