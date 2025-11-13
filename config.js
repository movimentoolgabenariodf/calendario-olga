// ============================================
// CONFIGURAÇÃO DE AGENDAS DO GOOGLE CALENDAR
// ============================================
// Para adicionar ou remover agendas, edite apenas este arquivo

const CALENDAR_CONFIG = {
    // Configurações gerais
    timezone: 'America/Sao_Paulo',
    height: 600,
    wkst: 1, // Semana começa na segunda-feira
    bgcolor: '#ffffff',
    
    // Lista de agendas do Google Calendar
    // Para adicionar uma nova agenda, copie o bloco abaixo e cole aqui
    // Formato: { src: 'ID_DA_AGENDA@group.calendar.google.com', color: '#CODIGO_COR' }
    calendars: [
        {
            src: 'bc84431c3459ec9894a33daca7199e898d7218e459f2331399cce7e3b7680908@group.calendar.google.com',
            color: '#F6BF26',
            description: 'Formativas e culturais'
        },
        {
            src: '31dc06c88a794b83d600c05c6505c248e48320073469712e82e7cbf18da17b54@group.calendar.google.com',
            color: '#E67C73',
            description: 'Brigadas'
        },
        {
            src: '648118d33aa97d76aa01eb491c07e473ae1a1f7a20bd47368c7d72c73556279f@group.calendar.google.com',
            color: '#4285F4',
            description: 'Atos e Eventos'
        },
        {
            src: '892c75608373b5dad6199a07949f0fa8e09f8b4041885220f081ce03de9d050c@group.calendar.google.com',
            color: '#E67C73',
            description: 'Brigadas especiais'
        },
        {
            src: 'bd2d794a96abb5b4708c08e2efad8136c5663b9ba346e7d4597a7e48fc506435@group.calendar.google.com',
            color: '#E67C73',
            description: 'Brigadas fixas'
        },
        {
            src: '167c0e7f60a4ecdfbf2dcba6d71dab6c3541fec1af014bd7515a6757861b5533@group.calendar.google.com',
            color: '#F6BF26',
            description: 'Eventos MLC'
        }
    ],
    
    // Opções de exibição
    showTitle: 0,
    showTabs: 0,
    showPrint: 0,
    showCalendars: 0,
    showTz: 0
};

// Função para gerar a URL do calendário
function buildCalendarURL(mode = 'AGENDA') {
    let url = `https://calendar.google.com/calendar/embed?height=${CALENDAR_CONFIG.height}&wkst=${CALENDAR_CONFIG.wkst}&bgcolor=${encodeURIComponent(CALENDAR_CONFIG.bgcolor)}&ctz=${CALENDAR_CONFIG.timezone}`;
    
    // Adicionar todas as agendas
    CALENDAR_CONFIG.calendars.forEach(calendar => {
        url += `&src=${encodeURIComponent(calendar.src)}&color=${encodeURIComponent(calendar.color)}`;
    });
    
    // Adicionar opções de exibição
    url += `&mode=${mode}`;
    url += `&showTitle=${CALENDAR_CONFIG.showTitle}`;
    url += `&showTabs=${CALENDAR_CONFIG.showTabs}`;
    url += `&showPrint=${CALENDAR_CONFIG.showPrint}`;
    url += `&showCalendars=${CALENDAR_CONFIG.showCalendars}`;
    url += `&showTz=${CALENDAR_CONFIG.showTz}`;
    
    return url;
}
