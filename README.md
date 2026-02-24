# 📦 Desafio DevOps – API + PostgreSQL no Kubernetes

## 📌 Descrição

Este projeto consiste na containerização de uma API desenvolvida com NestJS integrada a um banco PostgreSQL, ambos executando em um cluster Kubernetes.

O objetivo é demonstrar:

- Deploy de aplicação e banco no Kubernetes
- Configuração de persistência com PV/PVC
- Configuração de ConfigMaps
- Health checks (Probes)
- Observabilidade básica (logs e métricas)

# 🚀 1. Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Docker
- Kubernetes (Docker Desktop ou Minikube)
- kubectl
- (Opcional) Helm

Verifique se o cluster está ativo:

```bash
kubectl get nodes
```
---
# 🏗️ 2. Estrutura do Projeto Kubernetes

Estrutura de diretórios:

```
k8s/
 ├── api/
 │   ├── deployment.yaml
 │   ├── service.yaml
 │
 ├── postgres/
 │   ├── deployment.yaml
 │   ├── service.yaml
 │   ├── pvc.yaml
 │
 ├── configmap.yaml

```

# ⚙️ 3. Criando os Namespaces

```bash
kubectl create namespace desafio-api
kubectl create namespace desafio-db
```

Verificar:

```bash
kubectl get ns
```

# 🗄️ 4. Aplicando Recursos do Banco de Dados

Aplicar ConfigMap e PostgreSQL:

```bash
kubectl apply -f k8s/postgres/
kubectl apply -f k8s/configmap.yaml
```

Verificar pods:

```
kubectl get pods -n desafio-db
```

Verificar PVC:

```
kubectl get pvc -n desafio-db
```

# 🌐 5. Aplicando a API

kubectl apply -f k8s/api/

Verificar:

```
kubectl get pods -n desafio-api
kubectl get svc -n desafio-api
```

# 🧱 6. Estrutura dos Recursos Criados

🔹 Deployments

- app-api

- postgres

Responsáveis por gerenciar os pods e réplicas.

---

🔹 Services

- api-svc

- postgres-svc

Permitem comunicação interna entre API e banco via DNS do Kubernetes.

---

🔹 PersistentVolumeClaim (PVC)

Responsável por manter os dados do PostgreSQL persistentes mesmo após reinício do pod.

---

🔹 ConfigMap

Armazena variáveis como:

- POSTGRES_HOST

- POSTGRES_PORT

- POSTGRES_USER

- POSTGRES_DB

---

🔹 Probes

A API utiliza:

- startupProbe

- livenessProbe

- readinessProbe

Endpoints:

- GET /healthz

- GET /readyz

Garantem que o Kubernetes saiba quando o container está saudável e pronto para receber tráfego.

---

🔹 Resources (Requests e Limits)

A API possui:

```bash
requests:
  cpu: 400m
  memory: 128Mi

limits:
  cpu: 700m
  memory: 256Mi
```

Isso permite controle de consumo de recursos no cluster.


# 🔍 7. Observabilidade

📄 Logs

Ver logs da API:

```
kubectl logs -f deployment/app-api -n desafio-api
```

Ver logs do banco:

```
kubectl logs deployment/postgres -n desafio-db
```

---

📊 Métricas

Ver consumo de CPU e memória:

```
kubectl top pod -n desafio-api
kubectl top pod -n desafio-db
```

Caso o comando não funcione, instalar Metrics Server:

```
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
```

# 🧪 8. Testando a Integração API + Banco

🔹 Testar conexão com banco

Endpoint:

GET /status

Exemplo:

```
curl http://<API-IP>:3000/status
```

Retorno esperado:

```
Conexão OK
```

🔹 Inserir dados

Endpoint:

POST /dados

Exemplo:

```
curl -X POST http://<API-IP>:3000/dados \
     -H "Content-Type: application/json" \
     -d '{"name":"Jhoni"}'
```

Retorno esperado:

```
{
  "message": "Inserido com sucesso"
}
```


# 🧪 9. Verificando Status do Cluster

Listar todos os recursos:

```
kubectl get all -n desafio-api
kubectl get all -n desafio-db
```

Descrever um pod:

```
kubectl describe pod <nome-do-pod> -n desafio-api
```


# 🔄 10. Atualizando a Aplicação

Após gerar nova imagem Docker:

```
docker build -t usuario/app-api:vX .
docker push usuario/app-api:vX
```

Atualizar Deployment:

```
kubectl set image deployment/app-api app-api=usuario/app-api:vX -n desafio-api
```

---

🎯 Conclusão

Este projeto demonstra:

- Deploy de aplicação containerizada no Kubernetes

- Integração com banco PostgreSQL

- Persistência de dados

- Health checks

- Monitoramento básico via logs e métricas

- Controle de recursos

Em ambiente produtivo, recomenda-se:

- Utilização de Prometheus e Grafana

- Implementação de HPA (Horizontal Pod Autoscaler)

- Configuração de Ingress Controller

- Uso de Secrets para credenciais sensíveis
