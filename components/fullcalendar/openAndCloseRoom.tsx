import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import styles from './index.module.scss'
import { CalendarOptions } from '@fullcalendar/core'

const OpenAndCloseRoomCalendar = (props: CalendarOptions & any) => {
  return (
    <>
      <div className={`${styles.wrapper} ${styles.openAndCloseRoom}`}>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          selectable={true}
          unselectAuto={false}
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

          {...props}
        />
      </div>
    </>
  )
}

export default OpenAndCloseRoomCalendar

