# Clínica Horizonte

Site fictício de uma clínica médica multidisciplinar, criado para o desafio de HTML da DIO. Exercita HTML semântico, formatação de texto, navegação entre páginas, imagens SVG, iframe, tabelas e formulários.

## Executar

Abra o terminal na pasta que contém `index.html` e rode `py -m http.server 8000` (Windows) ou `python3 -m http.server 8000` (Linux/macOS). Acesse http://localhost:8000. Também é possível abrir `index.html` diretamente.

## Páginas

- `index.html`: apresentação e especialidades.
- `sobre.html`: missão, visão, valores.
- `horarios.html`: horários do enunciado e preços ilustrativos.
- `contato.html`: contatos fictícios, mapa de referência e formulário local.

O CSS é básico e compartilhado; as quatro imagens SVG são locais e diferentes. O JavaScript é usado apenas para simular o envio do formulário sem transmitir dados. O iframe do mapa requer internet e pode ser bloqueado pelo navegador. A clínica não existe; os contatos, preços e endereço de referência são ilustrativos. Não há serviço de agendamento ou armazenamento de mensagens.

## GitHub Pages

Crie um repositório público e envie os arquivos diretamente para a raiz (onde fica `index.html`). Em Settings > Pages, selecione Deploy from a branch, `main` e `/ (root)`. O projeto é estático e não necessita de build.

## Referência

Desafio de projeto da DIO: criação de site de clínica médica. O template original não foi fornecido, por isso a estrutura menu/header/content/footer foi recriada a partir do enunciado.
