import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Sparkles, Copy, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { contentApi } from '../lib/api';

export function ContentAssistant() {
  const { projectId } = useParams<{ projectId: string }>();
  const [targetUrl, setTargetUrl] = useState('');
  const [brandTone, setBrandTone] = useState('professional');
  const [draft, setDraft] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const draftMutation = useMutation({
    mutationFn: (data: any) => contentApi.draft(projectId!, data),
    onSuccess: (response) => {
      setDraft(response.data.draft);
    },
  });

  const handleGenerate = () => {
    if (targetUrl) {
      draftMutation.mutate({ targetUrl, brandTone });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Content Assistant</h1>
        <p className="text-gray-600 mt-1">Generate SEO-optimized content with schema markup</p>
      </div>

      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle>Content Parameters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Target URL
              </label>
              <input
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://example.com/article"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand Tone
              </label>
              <select
                value={brandTone}
                onChange={(e) => setBrandTone(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="professional">Professional</option>
                <option value="casual">Casual</option>
                <option value="technical">Technical</option>
                <option value="friendly">Friendly</option>
              </select>
            </div>
            <Button 
              onClick={handleGenerate} 
              disabled={!targetUrl || draftMutation.isPending}
            >
              <Sparkles className="h-5 w-5 mr-2" />
              {draftMutation.isPending ? 'Generating...' : 'Generate Content'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Draft Results */}
      {draft && (
        <>
          {/* Meta Data */}
          <Card>
            <CardHeader>
              <CardTitle>SEO Meta Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title ({draft.title.length} chars)
                </label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 p-3 bg-gray-50 rounded-lg text-sm">
                    {draft.title}
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => copyToClipboard(draft.title)}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Description ({draft.metaDescription.length} chars)
                </label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 p-3 bg-gray-50 rounded-lg text-sm">
                    {draft.metaDescription}
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => copyToClipboard(draft.metaDescription)}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  H1 Heading
                </label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 p-3 bg-gray-50 rounded-lg text-sm font-semibold">
                    {draft.h1}
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => copyToClipboard(draft.h1)}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Outline */}
          <Card>
            <CardHeader>
              <CardTitle>Content Outline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {draft.outline.map((section: any, idx: number) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-lg mb-2">{section.h2}</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {section.bullets.map((bullet: string, bidx: number) => (
                        <li key={bidx} className="text-sm text-gray-700">{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Body HTML */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>HTML Content</CardTitle>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(draft.bodyHtml)}
                >
                  {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                  Copy HTML
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div 
                className="prose max-w-none p-4 bg-gray-50 rounded-lg"
                dangerouslySetInnerHTML={{ __html: draft.bodyHtml }}
              />
            </CardContent>
          </Card>

          {/* Schema.org JSON-LD */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Schema.org JSON-LD</CardTitle>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(JSON.stringify(draft.schemaJsonLd, null, 2))}
                >
                  {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                  Copy Schema
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-xs">
                {JSON.stringify(draft.schemaJsonLd, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

