const firstPage = document.querySelector('#first-page');
const secondPage = document.querySelector('#second-page');

function showSecondPage() {
  firstPage.classList.remove('screen--active');
  secondPage.classList.add('screen--active');
  if (location.hash !== '#detalhes') {
    history.replaceState(null, '', '#detalhes');
  }
}

if (location.hash === '#detalhes') showSecondPage();

firstPage.addEventListener('click', showSecondPage);
firstPage.addEventListener('touchend', (event) => {
  event.preventDefault();
  showSecondPage();
}, { passive: false });

const studioCredit = document.querySelector('.studio-credit');
studioCredit.addEventListener('click', (event) => event.stopPropagation());
studioCredit.addEventListener('touchend', (event) => event.stopPropagation(), { passive: true });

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
