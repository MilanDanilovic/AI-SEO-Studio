import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp, FileText, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { projectsApi } from '../lib/api';

export function Dashboard() {
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const queryClient = useQueryClient();

  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const response = await projectsApi.list();
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: { name: string; domain: string }) => projectsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      setShowCreate(false);
      setName('');
      setDomain('');
    },
  });

  const handleCreate = () => {
    if (name && domain) {
      createMutation.mutate({ name, domain });
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your SEO projects and track performance</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="h-5 w-5 mr-2" />
          New Project
        </Button>
      </div>

      {/* Create Project Modal */}
      {showCreate && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Project</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="My SEO Project"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Domain
                </label>
                <input
                  type="url"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com"
                />
              </div>
              <div className="flex space-x-3">
                <Button onClick={handleCreate} disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Creating...' : 'Create Project'}
                </Button>
                <Button variant="outline" onClick={() => setShowCreate(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects?.map((project: any) => (
          <Card key={project._id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
              <p className="text-sm text-gray-600 mt-1">{project.domain}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <KpiItem icon={<FileText className="h-5 w-5" />} label="Keywords" value="-" />
                <KpiItem icon={<Sparkles className="h-5 w-5" />} label="Clusters" value="-" />
                <KpiItem icon={<TrendingUp className="h-5 w-5" />} label="Audits" value="-" />
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <Link to={`/keywords/${project._id}`}>
                  <Button variant="outline" className="w-full">
                    Open Project
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {!projects?.length && !showCreate && (
        <Card className="text-center py-12">
          <div className="flex flex-col items-center">
            <TrendingUp className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first SEO project</p>
            <Button onClick={() => setShowCreate(true)}>
              <Plus className="h-5 w-5 mr-2" />
              Create Project
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function KpiItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2 text-gray-600">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

