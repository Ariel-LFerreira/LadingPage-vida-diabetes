# 📁 Pasta img — VidaDiabetes

Coloque aqui as imagens do projeto.

## Imagens sugeridas para adicionar:

| Nome do arquivo         | Onde usar no HTML                        | Tamanho sugerido |
|-------------------------|------------------------------------------|------------------|
| hero-bg.jpg             | Imagem de fundo do Hero (opcional)       | 1920x1080px      |
| logo.png                | Logo no Header (substitui o texto)       | 200x60px         |
| avatar-maria.jpg        | Foto da Maria (depoimento 1)             | 100x100px        |
| avatar-joao.jpg         | Foto do João (depoimento 2)              | 100x100px        |
| avatar-ana.jpg          | Foto da Ana (depoimento 3)               | 100x100px        |
| icone-alimentacao.png   | Ícone do card Alimentação Saudável       | 64x64px          |
| icone-exercicio.png     | Ícone do card Exercícios Físicos         | 64x64px          |
| icone-medicacao.png     | Ícone do card Medicação Correta          | 64x64px          |
| icone-monitoramento.png | Ícone do card Monitoramento              | 64x64px          |
| og-image.jpg            | Imagem para compartilhamento (SEO)       | 1200x630px       |
| favicon.ico             | Ícone da aba do navegador                | 32x32px          |

## Como usar uma imagem no HTML:

### Substituir emoji do card por imagem:
```html
<!-- Antes (emoji) -->
<div class="card-icon">🍎</div>

<!-- Depois (imagem) -->
<div class="card-icon">
  <img src="img/icone-alimentacao.png" alt="Alimentação saudável"/>
</div>
```

### Adicionar foto nos depoimentos:
```html
<!-- Antes (letra em CSS) -->
<div class="avatar">M</div>

<!-- Depois (foto real) -->
<div class="avatar">
  <img src="img/avatar-maria.jpg" alt="Maria Silva" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"/>
</div>
```

### Adicionar favicon:
```html
<!-- Coloque dentro do <head> no index.html -->
<link rel="icon" type="image/x-icon" href="img/favicon.ico"/>
```
