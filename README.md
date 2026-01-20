# 📸 Galeria Async
![Badge Status](https://img.shields.io/badge/Status-Concluído-green)
![Badge Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20Tailwind%20%7C%20JS-blue)

Uma aplicação web de galeria de fotos desenvolvida para demonstrar o domínio de **JavaScript Assíncrono**, **Manipulação de DOM** e **Consumo de APIs**.


## 📸 Preview

![Preview do Projeto](./assets/img/image.png)


---

## 🛠️ Tecnologias Utilizadas

* **HTML5** (Estrutura semântica)
* **CSS3 / Tailwind CSS** (Estilização via CDN para prototipagem rápida)
* **JavaScript (ES6+)**
    * `async/await` para controle de fluxo assíncrono.
    * `fetch API` para requisições HTTP.
    * `DOM Manipulation` para renderização dinâmica.

## ✨ Funcionalidades

* **Consumo de API Externa:** Integração com a API [Lorem Picsum](https://picsum.photos/).
* **Paginação ("Load More"):** Gerenciamento de estado para carregar mais imagens sem recarregar a página.
* **Feedback de Interface:**
    * Estado de Carregamento (Spinner).
    * Tratamento de Erros (Mensagens amigáveis ao usuário caso a API falhe).
    * Desativação de botões durante requisições para evitar chamadas duplas.

## 🧠 Destaques de Código

O foco principal deste desafio foi o uso correto de `try/catch` em funções assíncronas para garantir que a aplicação nunca quebre silenciosamente.

```javascript
async function fetchImages(page = 1) {
    if (isFetching) return; // Previne cliques múltiplos
    
    try {
        const response = await fetch(`...`);
        
        // Verificação manual de erro HTTP (o fetch não rejeita 404/500 sozinho)
        if (!response.ok) throw new Error(`Erro: ${response.status}`);
        
        const data = await response.json();
        renderGallery(data);
        
    } catch (error) {
        // Tratamento de erro visual para o usuário
        showError('Não foi possível carregar as imagens.');
    } finally {
        // Garante que o spinner suma independente do resultado
        isFetching = false;
        spinner.classList.add('hidden');
    }
}
```

## 🛠️ Como Executar

Simplesmente clone o repositório e abra o arquivo `index.html` no seu navegador. Não é necessário instalação de dependências via npm, pois o projeto utiliza CDNs para máxima portabilidade.

```bash
# Clone o repositório
git clone https://github.com/Alicia-Alexia/conversor_moeda_axios.git

# Entre na pasta
cd conversor-moeda-axios

# Abra o index.html (ou use uma extensão como Live Server)
```
## 📂 Estrutura de Arquivos

A estrutura foi pensada para projetos estáticos, mantendo a raiz limpa e os recursos organizados:

/galeria_fotos

    │
    ├── assets/              <-- Pasta principal de recursos
    │   ├── js/              <-- Pasta específica para Scripts
    │   │   └── script.js
    │   │
    │   │
    │   └── img/ 
    |        └── image.png     
    │
    ├── index.html           
    └── README.md         <-- Documentação


## 🤝 Autor
Desenvolvido por Alicia como parte de estudos em Frontend Development.