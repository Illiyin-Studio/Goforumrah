import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import styles from './index.module.scss'

const OpenAndCloseRoomCalendar = () => {
  return (
    <>
      <div className={`${styles.wrapper} ${styles.openAndCloseRoom}`}>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          selectable={true}
          unselectAuto={false}
          select={({ start, end, view }) => {
            // console.log(start, end, view);
          }}
          viewHeight={'auto'}
          height={'auto'}
          contentHeight={'auto'}
          fixedWeekCount={false}
          headerToolbar={{
            start: 'title',
            center: '',
            end: 'prev next',
          }}
          aspectRatio={1.75}
          viewClassNames={styles.view}
          dayHeaderClassNames={styles.dayHeader}
          dayCellClassNames={styles.dayCell}
          eventSources={[
            {
              events: [
                {
                  title: '',
                  date: '2023-07-15',
                  className: 'fc-custom-event-status closed'
                },
                {
                  title: '',
                  date: '2023-07-18',
                  className: 'fc-custom-event-status'
                },
                {
                  title: '1 left to sell',
                  date: '2023-07-18',
                  className: 'fc-custom-event-status-left'
                },
                {
                  title: '',
                  date: '2023-08-23',
                  className: 'fc-custom-event-status',
                },
                {
                  title: '1 left to sell',
                  date: '2023-08-23',
                  className: 'fc-custom-event-status-left'
                },
                {
                  title: '',
                  date: '2023-08-21',
                  className: 'fc-custom-event-status closed'
                },
              ]
            }
          ]}
        />
      </div>
    </>
  )
}

export default OpenAndCloseRoomCalendar

