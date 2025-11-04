import { Outlet, Link, useLocation } from 'react-router-dom';
import { BarChart3, FileText, Lightbulb, Search, TrendingUp } from 'lucide-react';

export function Layout() {
  const location = useLocation();
  const projectId = location.pathname.split('/')[2] || 'demo';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <Search className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold">AI SEO Studio</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <NavLink to="/dashboard" icon={<BarChart3 className="h-5 w-5" />}>
              Dashboard
            </NavLink>
            <NavLink to={`/keywords/${projectId}`} icon={<FileText className="h-5 w-5" />}>
              Keywords
            </NavLink>
            <NavLink to={`/analyze/${projectId}`} icon={<Search className="h-5 w-5" />}>
              Analyzer
            </NavLink>
            <NavLink to={`/content/${projectId}`} icon={<Lightbulb className="h-5 w-5" />}>
              Content
            </NavLink>
            <NavLink to={`/predict/${projectId}`} icon={<TrendingUp className="h-5 w-5" />}>
              Predict
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}

function NavLink({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      className={`flex items-center space-x-2 px-3 py-4 border-b-2 text-sm font-medium transition-colors ${
        isActive
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
      }`}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
}

