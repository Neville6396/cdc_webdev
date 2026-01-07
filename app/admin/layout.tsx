
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const isAdmin = true;

  if (!isAdmin) {
    return <h2>Unauthorized</h2>;
  }

  return (
    <div style={{ padding: 30 }}>
      <nav>
        <a href="/admin/dashboard">Dashboard</a>
        <a href="/admin/products">Products</a>
        <a href="/admin/upload">Upload</a>
      </nav>
      <hr />
      {children}
    </div>
  );
}
