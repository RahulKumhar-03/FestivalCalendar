import { Component } from '@angular/core';
import dayGridPlugin from '@fullcalendar/daygrid'
import { CalendarOptions } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction'; 
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'FestivalCalendar';
  calendarOptions : CalendarOptions = {
    plugins: [
      interactionPlugin,
      dayGridPlugin,
    ],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,dayGridWeek'
    },
    initialView: 'dayGridMonth',
    dateClick: (arg) => this.handleDateClick(arg),
    events: [
      { title: 'event 1', date: '2025-08-08' },
      { title: 'event 2', date: '2025-08-09' }
    ]
  }
  handleDateClick(arg: any){
    alert('Date Clicked' +arg.dateStr)
  }
}
export interface Event{
  title: string
  date:Date
}
