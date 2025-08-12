# Define a imagem base como Node.js versão 21 na variante "slim" (mais leve)
FROM node:21-slim

# Atualiza pacotes do sistema e instala dependências necessárias:
# - openssl: biblioteca para criptografia e certificados SSL/TLS
# - procps: utilitários do sistema (ps, top, kill) para gerenciamento de processos
RUN apt update && apt install -y openssl procps

# Instala globalmente o NestJS CLI na versão específica 10.3.2
# Ferramenta de linha de comando para criar e gerenciar projetos NestJS
RUN npm install -g @nestjs/cli@10.3.2

# Define o diretório de trabalho onde a aplicação será executada
WORKDIR /home/node/app

# Muda para o usuário 'node' (não-root) por questões de segurança
USER node

# Comando padrão que mantém o container rodando indefinidamente
# Útil para desenvolvimento - permite entrar no container e executar comandos manualmente
CMD  tail -f /dev/null