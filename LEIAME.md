# Iron Wolf Gráfica

Precisa de Java 21 e Maven.

    ADMIN_TOKEN=escolha-uma-senha-longa mvn spring-boot:run

(PowerShell: `$env:ADMIN_TOKEN="senha"; mvn spring-boot:run`)

Site: http://localhost:8080

Ver os pedidos:

    curl -H "X-Admin-Token: sua-senha" http://localhost:8080/api/orcamentos

Os pedidos ficam salvos na pasta `dados/`.
Antes de colocar no ar: use HTTPS e adicione limite de envios contra spam.
