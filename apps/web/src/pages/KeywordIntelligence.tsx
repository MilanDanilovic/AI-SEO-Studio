import { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Upload, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { keywordsApi } from '../lib/api';

export function KeywordIntelligence() {
  const { projectId } = useParams<{ projectId: string }>();
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const { data: keywords } = useQuery({
    queryKey: ['keywords', projectId],
    queryFn: async () => {
      const response = await keywordsApi.list(projectId!);
      return response.data;
    },
    enabled: !!projectId,
  });

  const ingestMutation = useMutation({
    mutationFn: async (keywords: any[]) => {
      return keywordsApi.ingest(projectId!, keywords);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords', projectId] });
      setFile(null);
    },
  });

  const clusterMutation = useMutation({
    mutationFn: () => keywordsApi.cluster(projectId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords', projectId] });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      parseCSV(selectedFile);
    }
  };

  const parseCSV = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim());
      const keywords = lines.slice(1).map(line => {
        const [term, volume, kd] = line.split(',').map(s => s.trim());
        return {
          term,
          volume: volume ? parseInt(volume) : undefined,
          kd: kd ? parseFloat(kd) : undefined,
        };
      }).filter(kw => kw.term);

      ingestMutation.mutate(keywords);
    };
    reader.readAsText(file);
  };

  // Group keywords by cluster
  const clusters = keywords?.reduce((acc: any, kw: any) => {
    const clusterId = kw.clusterId || 'unclustered';
    if (!acc[clusterId]) acc[clusterId] = [];
    acc[clusterId].push(kw);
    return acc;
  }, {}) || {};

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Keyword Intelligence</h1>
          <p className="text-gray-600 mt-1">Import and cluster your keywords semantically</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-5 w-5 mr-2" />
            Import CSV
          </Button>
          <Button 
            onClick={() => clusterMutation.mutate()} 
            disabled={!keywords?.length || clusterMutation.isPending}
          >
            <Sparkles className="h-5 w-5 mr-2" />
            {clusterMutation.isPending ? 'Clustering...' : 'Cluster Keywords'}
          </Button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
      />

      {ingestMutation.isPending && (
        <Card>
          <CardContent>
            <div className="text-center py-4">
              <p className="text-gray-600">Importing keywords...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      {keywords && keywords.length > 0 && (
        <div className="grid grid-cols-3 gap-6">
          <Card>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{keywords.length}</div>
                <div className="text-sm text-gray-600 mt-1">Total Keywords</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {Object.keys(clusters).length - (clusters.unclustered ? 1 : 0)}
                </div>
                <div className="text-sm text-gray-600 mt-1">Clusters</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {clusters.unclustered?.length || 0}
                </div>
                <div className="text-sm text-gray-600 mt-1">Unclustered</div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Clusters Display */}
      {Object.entries(clusters).map(([clusterId, clusterKeywords]: [string, any]) => (
        <Card key={clusterId}>
          <CardHeader>
            <CardTitle>
              {clusterId === 'unclustered' ? 'Unclustered Keywords' : `Cluster: ${clusterId}`}
              <span className="text-sm font-normal text-gray-500 ml-2">
                ({clusterKeywords.length} keywords)
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {clusterKeywords.map((kw: any) => (
                <div key={kw._id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="font-medium text-sm">{kw.term}</div>
                  {(kw.volume || kw.kd) && (
                    <div className="flex space-x-3 mt-1 text-xs text-gray-600">
                      {kw.volume && <span>Vol: {kw.volume}</span>}
                      {kw.kd && <span>KD: {kw.kd}%</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {!keywords || keywords.length === 0 && (
        <Card className="text-center py-12">
          <div className="flex flex-col items-center">
            <Upload className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No keywords yet</h3>
            <p className="text-gray-600 mb-6">
              Import a CSV file with columns: term, volume, kd
            </p>
            <Button onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-5 w-5 mr-2" />
              Import Keywords
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

