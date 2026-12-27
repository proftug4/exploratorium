# Exploratorium — Worlds of discovery

[Portal](https://proftug4.github.io/exploratorium/) estático sem dependências. Para testar localmente, executar `python3 -m http.server 8000` e abrir http://localhost:8000/.

## Colecção

Em collection.js, duplicar um objecto de worlds e preencher name, url, image (caminho local), color (cor clara) e as listas en e pt com categoria, lema e descrição das características. Usar observer apenas para experiências de observação. Adicionar a ilustração vertical WebP. A grelha e a numeração são automáticas. Ajustar os lemas e introduções no topo e os metadados de index.html quando necessário.

As ilustrações originais foram geradas com assistência de IA para o portal. São interpretações artísticas. Nenhuma chamada de IA ocorre durante a visita. Só a preferência de idioma fica guardada no navegador.

## Publicação

O GitHub Pages serve a raiz de gh-pages. Após validar e confirmar as alterações em main, executar `git push origin main main:gh-pages`. Verificar os dois idiomas após recarregar, os cartões, a tecla Escape nos diálogos, as ligações e a apresentação em ecrãs estreitos e largos.
