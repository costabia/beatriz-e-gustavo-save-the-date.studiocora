const firstPage = document.querySelector('#first-page');
const secondPage = document.querySelector('#second-page');

function showSecondPage() {
  firstPage.classList.remove('screen--active');
  secondPage.classList.add('screen--active');
}

// A página de detalhes é um estado temporário: ao recarregar, sempre recomeça
// pela capa, mesmo que o navegador tenha mantido #detalhes no endereço.
if (location.hash) {
  history.replaceState(null, '', `${location.pathname}${location.search}`);
}

const openingImageButton = document.querySelector('.opening-image-button');
openingImageButton.addEventListener('click', showSecondPage);
openingImageButton.addEventListener('touchend', (event) => {
  event.preventDefault();
  showSecondPage();
}, { passive: false });

function addCalendarReminder() {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = 'evento.ics';
    return;
  }

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Beatriz e Gustavo//Save the Date//PT-BR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:beatriz-gustavo-2027-04-24@save-the-date',
    'DTSTAMP:20261211T120000Z',
    'DTSTART;TZID=America/Sao_Paulo:20270424T160000',
    'DTEND;TZID=America/Sao_Paulo:20270424T220000',
    'SUMMARY:Casamento Beatriz e Gustavo',
    'LOCATION:Lagoa Japarana\\, Pontal do Ouro\\, Vitória - ES',
    'DESCRIPTION:Save the Date — Beatriz e Gustavo',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\\r\\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'beatriz-e-gustavo.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

document.querySelector('.calendar-button').addEventListener('click', addCalendarReminder);
