import { Component } from '@angular/core';

import { CalendarOptions, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent {
  calendarOptions: CalendarOptions = {
    initialView: "dayGridMonth",
    plugins: [dayGridPlugin, interactionPlugin],
    dateClick: (arg) => this.handleDateClick(arg),
    events: [
      { title: 'Adoration Eucharistique', date: '2026-05-14', className: 'event-liturgy' },
      { title: 'Mariage Paroissial', date: '2026-05-10', className: 'event-rencontre' },
      { title: 'Confessions', date: '2026-05-15', className: 'event-liturgy' },
      { title: 'Messe de Pentecôte', date: '2026-05-24', className: 'event-messe' },
      { title: 'Réunion des Jeunes', date: '2026-05-25', className: 'event-rencontre' },
      { title: 'Messe Quotidienne', date: '2026-05-12', className: 'event-messe' },
      { title: 'Catéchèse Adultes', date: '2026-05-13', className: 'event-liturgy' },
      { title: 'Conseil Paroissial', date: '2026-05-18', className: 'event-rencontre' }
    ],
    height: 'auto',
    contentHeight: 'auto',
    aspectRatio: 1.35,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: ''
    },
    buttonText: {
      today: 'Aujourd\'hui',
      month: 'Mois',
      week: 'Semaine',
      day: 'Jour',
      list: 'Liste'
    },
    locale: 'fr',
    firstDay: 1,
    weekends: true,
    editable: false,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: 3,
    navLinks: true,
    eventTimeFormat: {
      hour: '2-digit',
      minute: '2-digit',
      meridiem: false,
      hour12: false
    }
  }

  handleDateClick(arg: DateClickArg) {
    // Logic for clicking a date could go here
    console.log('Date clicked: ' + arg.dateStr);
  }
}