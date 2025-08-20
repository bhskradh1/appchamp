export default function Events({ events = [] }) {
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-semibold mb-4">Upcoming Events</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {events.length === 0 && <p className="text-gray-600">No events yet.</p>}
        {events.map(ev => (
          <div key={ev.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{ev.title}</h3>
            <p className="text-gray-700 mt-1">{ev.description}</p>
            <p className="text-sm text-gray-500 mt-2">{new Date(ev.event_date).toDateString()}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
