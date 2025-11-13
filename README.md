# Calendário Movimento Olga Benario

Calendário de atividades do Movimento de Mulheres Olga Benario com identidade visual feminista e integração com Google Calendar.

## Arquivos

- **index.html** - Página principal do calendário
- **style.css** - Estilos com identidade visual do Movimento Olga Benario (roxo/lilás)
- **script.js** - Funcionalidades de interação e controle de visualização
- **config.js** - Configuração centralizada das agendas do Google Calendar
- **logo-olga-circular.jpg** - Logo circular do movimento

## Identidade Visual

### Cores Principais
- **Roxo Principal**: `#B57FB5`
- **Roxo Claro**: `#D4A5D4`
- **Roxo Escuro**: `#8B5A8B`
- **Roxo de Destaque**: `#C891C8`

### Elementos Visuais
- Gradientes roxos no header e footer
- Símbolos feministas (♀, ✊, ✿)
- Logo circular do movimento
- Frase: "São flores, são armas, mulheres em ação, unidas na luta, pela revolução"

## Como Adicionar/Remover Agendas

Para facilitar a manutenção, todas as agendas estão centralizadas no arquivo **config.js**.

### Adicionar uma nova agenda:

1. Abra o arquivo `config.js`
2. Localize o array `calendars`
3. Adicione um novo objeto no formato:

```javascript
{
    src: 'ID_DA_AGENDA@group.calendar.google.com',
    color: '#CODIGO_COR',
    description: 'Descrição da agenda'
}
```

### Remover uma agenda:

1. Abra o arquivo `config.js`
2. Localize o objeto da agenda que deseja remover
3. Delete o objeto completo (incluindo as chaves `{}`)

### Exemplo:

```javascript
calendars: [
    {
        src: 'agenda1@group.calendar.google.com',
        color: '#F6BF26',
        description: 'Eventos principais'
    },
    {
        src: 'agenda2@group.calendar.google.com',
        color: '#E67C73',
        description: 'Brigadas'
    }
    // Adicione mais agendas aqui
]
```

## Funcionalidades

- **Visualização por Mês**: Botão "Mês" ou tecla `D`
- **Visualização por Semana**: Botão "Semana" ou tecla `S`
- **Visualização Cronograma**: Botão "Cronograma" ou tecla `A`
- **Responsivo**: Adaptado para mobile e desktop
- **Acessibilidade**: Controles por teclado e foco visível

## CTA para A Verdade

O Call-to-Action (CTA) para o jornal "A Verdade" foi mantido conforme solicitado, direcionando para https://averdade.org.br/

## Tecnologias

- HTML5
- CSS3 (com variáveis CSS)
- JavaScript (Vanilla)
- Google Calendar Embed API
- Fontes: Anton e Oswald (Google Fonts)

## Créditos

Desenvolvido para o **Movimento de Mulheres Olga Benario**  
*"Lutei pelo justo, pelo bom e pela melhor do mundo"* - Olga Benario Prestes
