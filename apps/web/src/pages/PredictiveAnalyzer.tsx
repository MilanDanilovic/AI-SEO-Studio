import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { TrendingUp, BarChart2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { predictApi } from '../lib/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PredictiveAnalyzer() {
  const { projectId } = useParams<{ projectId: string }>();
  const [url, setUrl] = useState('');
  const [position, setPosition] = useState(5);
  const [titleLength, setTitleLength] = useState(50);
  const [hasMetaDesc, setHasMetaDesc] = useState(false);
  const [wordCount, setWordCount] = useState(500);
  const [internalLinks, setInternalLinks] = useState(5);
  const [hasSchema, setHasSchema] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const predictMutation = useMutation({
    mutationFn: (features: any) => predictApi.predict(projectId!, { url, features }),
    onSuccess: (response) => {
      setPrediction(response.data.prediction);
    },
  });

  const handlePredict = () => {
    if (url) {
      const features = {
        position,
        title_length: titleLength,
        has_meta_description: hasMetaDesc,
        word_count: wordCount,
        internal_links: internalLinks,
        has_schema: hasSchema,
      };
      predictMutation.mutate(features);
    }
  };

  const chartData = prediction ? [
    { name: 'Current', ctr: 0 },
    { name: 'Low Est.', ctr: prediction.confLow },
    { name: 'Predicted', ctr: prediction.ctrDelta },
    { name: 'High Est.', ctr: prediction.confHigh },
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Predictive CTR Analyzer</h1>
        <p className="text-gray-600 mt-1">Estimate traffic uplift from SEO optimizations</p>
      </div>

      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle>Page Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Page URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/page"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Position: {position}
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={position}
                onChange={(e) => setPosition(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title Length: {titleLength}
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={titleLength}
                onChange={(e) => setTitleLength(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Word Count: {wordCount}
              </label>
              <input
                type="range"
                min="100"
                max="3000"
                step="100"
                value={wordCount}
                onChange={(e) => setWordCount(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Internal Links: {internalLinks}
              </label>
              <input
                type="range"
                min="0"
                max="20"
                value={internalLinks}
                onChange={(e) => setInternalLinks(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={hasMetaDesc}
                  onChange={(e) => setHasMetaDesc(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">Has Meta Description</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={hasSchema}
                  onChange={(e) => setHasSchema(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">Has Schema Markup</span>
              </label>
            </div>
          </div>

          <div className="mt-6">
            <Button onClick={handlePredict} disabled={!url || predictMutation.isPending}>
              <TrendingUp className="h-5 w-5 mr-2" />
              {predictMutation.isPending ? 'Analyzing...' : 'Predict Uplift'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {prediction && (
        <>
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardContent>
                <div className="text-center py-4">
                  <div className="text-3xl font-bold text-green-600">
                    +{prediction.ctrDelta}%
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Predicted CTR Uplift</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="text-center py-4">
                  <div className="text-3xl font-bold text-blue-600">
                    {prediction.confLow}%
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Low Estimate</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="text-center py-4">
                  <div className="text-3xl font-bold text-purple-600">
                    {prediction.confHigh}%
                  </div>
                  <div className="text-sm text-gray-600 mt-1">High Estimate</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                <div className="flex items-center space-x-2">
                  <BarChart2 className="h-5 w-5" />
                  <span>Uplift Projection</span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis label={{ value: 'CTR Uplift %', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Bar dataKey="ctr" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {position > 3 && (
                  <Recommendation 
                    text="Focus on improving rankings. Pages in positions 1-3 see significantly higher CTR."
                  />
                )}
                {(titleLength < 30 || titleLength > 65) && (
                  <Recommendation 
                    text="Optimize title length to 50-60 characters for better display in search results."
                  />
                )}
                {!hasMetaDesc && (
                  <Recommendation 
                    text="Add a compelling meta description to improve click-through rates."
                  />
                )}
                {wordCount < 800 && (
                  <Recommendation 
                    text="Consider expanding content to 1000+ words for better depth and rankings."
                  />
                )}
                {internalLinks < 3 && (
                  <Recommendation 
                    text="Add more internal links to improve site structure and user engagement."
                  />
                )}
                {!hasSchema && (
                  <Recommendation 
                    text="Implement schema.org markup to enhance SERP appearance with rich snippets."
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

function Recommendation({ text }: { text: string }) {
  return (
    <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
      <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
      <p className="text-sm text-gray-700">{text}</p>
    </div>
  );
}

