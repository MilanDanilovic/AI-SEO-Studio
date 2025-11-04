import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Search, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { pagesApi } from '../lib/api';

export function PageAnalyzer() {
  const { projectId } = useParams<{ projectId: string }>();
  const [url, setUrl] = useState('');
  const [selectedReport, setSelectedReport] = useState<any>(null);

  const { data: reports } = useQuery({
    queryKey: ['reports', projectId],
    queryFn: async () => {
      const response = await pagesApi.list(projectId!);
      return response.data;
    },
    enabled: !!projectId,
  });

  const analyzeMutation = useMutation({
    mutationFn: (url: string) => pagesApi.analyze(projectId!, url),
    onSuccess: (response) => {
      setSelectedReport(response.data);
      setUrl('');
    },
  });

  const fixesMutation = useMutation({
    mutationFn: (url: string) => pagesApi.fixes(projectId!, url),
    onSuccess: (response) => {
      setSelectedReport((prev: any) => ({ ...prev, fixes: response.data.fixes }));
    },
  });

  const handleAnalyze = () => {
    if (url) {
      analyzeMutation.mutate(url);
    }
  };

  const handleGenerateFixes = () => {
    if (selectedReport?.url) {
      fixesMutation.mutate(selectedReport.url);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Page Analyzer</h1>
        <p className="text-gray-600 mt-1">Audit pages and get AI-powered optimization recommendations</p>
      </div>

      {/* URL Input */}
      <Card>
        <CardContent>
          <div className="flex space-x-3">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/page"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <Button onClick={handleAnalyze} disabled={!url || analyzeMutation.isPending}>
              <Search className="h-5 w-5 mr-2" />
              {analyzeMutation.isPending ? 'Analyzing...' : 'Analyze'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      {reports && reports.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Audits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {reports.slice(0, 5).map((report: any) => (
                <button
                  key={report._id}
                  onClick={() => setSelectedReport(report)}
                  className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-sm truncate">{report.url}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Audit Results */}
      {selectedReport && (
        <>
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Audit Results</CardTitle>
                  <p className="text-sm text-gray-600 mt-1 break-all">{selectedReport.url}</p>
                </div>
                <Button 
                  size="sm" 
                  onClick={handleGenerateFixes}
                  disabled={fixesMutation.isPending}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  {fixesMutation.isPending ? 'Generating...' : 'Generate Fixes'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <AuditMetric 
                  label="Title" 
                  value={selectedReport.audit.title || 'Missing'}
                  status={selectedReport.audit.title ? 'good' : 'warning'}
                />
                <AuditMetric 
                  label="H1" 
                  value={selectedReport.audit.h1 || 'Missing'}
                  status={selectedReport.audit.h1 ? 'good' : 'warning'}
                />
                <AuditMetric 
                  label="Word Count" 
                  value={selectedReport.audit.wordCount}
                  status={selectedReport.audit.wordCount > 500 ? 'good' : 'warning'}
                />
                <AuditMetric 
                  label="Schema" 
                  value={selectedReport.audit.hasJsonLd ? 'Yes' : 'No'}
                  status={selectedReport.audit.hasJsonLd ? 'good' : 'warning'}
                />
                <AuditMetric 
                  label="H2 Tags" 
                  value={selectedReport.audit.h2Tags.length}
                />
                <AuditMetric 
                  label="Internal Links" 
                  value={selectedReport.audit.internalLinks}
                />
                <AuditMetric 
                  label="External Links" 
                  value={selectedReport.audit.externalLinks}
                />
                <AuditMetric 
                  label="Entities" 
                  value={selectedReport.audit.entities.length}
                />
              </div>
            </CardContent>
          </Card>

          {/* AI Fixes */}
          {selectedReport.fixes && (
            <Card>
              <CardHeader>
                <CardTitle>AI Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedReport.fixes.map((fix: any, idx: number) => (
                    <div key={idx} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start space-x-3">
                        <Sparkles className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="px-2 py-0.5 text-xs font-medium bg-blue-200 text-blue-800 rounded">
                              {fix.type}
                            </span>
                          </div>
                          {fix.before && (
                            <div className="mb-2">
                              <div className="text-xs text-gray-600 mb-1">Current:</div>
                              <div className="text-sm bg-white p-2 rounded border border-gray-200 line-through">
                                {fix.before}
                              </div>
                            </div>
                          )}
                          <div className="mb-2">
                            <div className="text-xs text-gray-600 mb-1">Recommended:</div>
                            <div className="text-sm bg-white p-2 rounded border border-green-200">
                              {fix.after}
                            </div>
                          </div>
                          <div className="text-sm text-gray-700 mt-2">
                            <strong>Why:</strong> {fix.rationale}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

function AuditMetric({ 
  label, 
  value, 
  status 
}: { 
  label: string; 
  value: string | number; 
  status?: 'good' | 'warning' | 'error';
}) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-gray-600">{label}</div>
        {status === 'good' && <CheckCircle className="h-4 w-4 text-green-600" />}
        {status === 'warning' && <AlertCircle className="h-4 w-4 text-yellow-600" />}
      </div>
      <div className="text-sm font-semibold truncate">{value}</div>
    </div>
  );
}

