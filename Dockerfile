# Usar uma imagem base leve com o servidor web NGINX
FROM nginx:alpine

# Copia todo o conteúdo da pasta atual (onde o Dockerfile está)
# para a pasta padrão do NGINX onde os arquivos de site ficam.
COPY . /usr/share/nginx/html

# Expõe a porta 80, que é a porta padrão que o NGINX usa para servir sites.
EXPOSE 80