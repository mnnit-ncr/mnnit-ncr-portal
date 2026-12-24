import events from '../data/upcoming-events.json'

export default {
  load() {
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date())

    return events
      .filter(event => event.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(event => ({
        ...event,
        formattedDate: new Date(event.date).toLocaleDateString('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      }))
  }
}
