import './admin.css';

export const metadata = {
  title: 'Painel do fotógrafo',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return <div className="admin-body">{children}</div>;
}
