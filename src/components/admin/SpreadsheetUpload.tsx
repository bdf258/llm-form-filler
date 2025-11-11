import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Upload } from 'lucide-react';
import { Question } from '@/lib/types';

interface SpreadsheetUploadProps {
  onImport: (questions: Question[]) => void;
}

export default function SpreadsheetUpload({ onImport }: SpreadsheetUploadProps) {
  const [preview, setPreview] = useState<Question[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [fileName, setFileName] = useState('');

  const parseSpreadsheet = (file: File) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        // Get first sheet
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        // Map to Question format
        const questions: Question[] = jsonData.map((row: any, index) => ({
          id: `${row.Section || 1}.${row.Number || index + 1}`,
          section: Number(row.Section) || 1,
          number: Number(row.Number) || index + 1,
          title: row.Title || '',
          prompt: row.Prompt || '',
          category: row.Category || 'AI governance',
          tags: row.Tags ? row.Tags.split(',').map((t: string) => t.trim()) : [],
          suggestedSources: row['Suggested Sources']
            ? row['Suggested Sources'].split(',').map((s: string) => s.trim())
            : [],
          outlineSections: row.Outline
            ? row.Outline.split(',').map((o: string) => o.trim())
            : [],
        }));

        setPreview(questions);
        setFileName(file.name);
        setShowPreview(true);
      } catch (error) {
        console.error('Error parsing spreadsheet:', error);
        alert('Error parsing spreadsheet. Please check the file format.');
      }
    };

    reader.readAsBinaryString(file);
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      parseSpreadsheet(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
    },
    multiple: false,
  });

  const handleImport = () => {
    onImport(preview);
    setShowPreview(false);
    setPreview([]);
    setFileName('');
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Upload Spreadsheet</CardTitle>
          <CardDescription>
            Upload an Excel or CSV file containing questions. The file should have columns for Section, Number, Title, Prompt, Category, Tags, Suggested Sources, and Outline.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-primary bg-primary/5'
                : 'border-muted-foreground/25 hover:border-primary/50'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            {isDragActive ? (
              <p className="text-lg">Drop the file here...</p>
            ) : (
              <>
                <p className="text-lg mb-2">Drag and drop a spreadsheet here</p>
                <p className="text-sm text-muted-foreground">
                  or click to select a file (.xlsx, .xls, .csv)
                </p>
              </>
            )}
          </div>

          <div className="mt-6">
            <h3 className="font-medium mb-2">Expected Format:</h3>
            <div className="bg-muted p-4 rounded-md font-mono text-xs overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left pr-4">Section</th>
                    <th className="text-left pr-4">Number</th>
                    <th className="text-left pr-4">Title</th>
                    <th className="text-left pr-4">Prompt</th>
                    <th className="text-left pr-4">Category</th>
                    <th className="text-left">Tags</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="pr-4">1</td>
                    <td className="pr-4">1</td>
                    <td className="pr-4">Question Title</td>
                    <td className="pr-4">Question prompt...</td>
                    <td className="pr-4">AI governance</td>
                    <td>tag1, tag2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Preview Extracted Questions</DialogTitle>
            <DialogDescription>
              Found {preview.length} questions from {fileName}. Review before importing.
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto max-h-[400px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">#</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Tags</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {preview.map((q) => (
                  <TableRow key={q.id}>
                    <TableCell className="font-mono text-sm">{q.id}</TableCell>
                    <TableCell>{q.title}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{q.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {q.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {q.tags.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{q.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPreview(false)}>
              Cancel
            </Button>
            <Button onClick={handleImport}>
              Import {preview.length} Questions
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
