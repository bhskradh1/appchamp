export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-12">
      <div className="container py-6 text-sm text-gray-600 flex justify-between">
        <span>© {new Date().getFullYear()} Champion English School</span>
        <span>Built with Next.js + Supabase</span>
      </div>
    </footer>
  );
}
