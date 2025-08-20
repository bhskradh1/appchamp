export default function NoticeBoard({ notices = [] }) {
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-semibold mb-4">Notice Board</h2>
      <div className="space-y-4">
        {notices.length === 0 && <p className="text-gray-600">No notices yet.</p>}
        {notices.map(n => (
          <div key={n.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{n.title}</h3>
            <p className="text-gray-700 mt-1">{n.content}</p>
            <p className="text-sm text-gray-500 mt-2">{new Date(n.created_at).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
