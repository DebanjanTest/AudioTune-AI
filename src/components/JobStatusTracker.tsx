import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { CheckCircle2, Clock, FileAudio, History, Loader2, XCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { AudioJob } from './AudioEditor';

interface JobStatusTrackerProps {
  jobs: AudioJob[];
}

const statusIcons: Record<AudioJob['status'], React.ReactNode> = {
    Pending: <Clock className="h-4 w-4 text-amber-500" />,
    Processing: <Loader2 className="h-4 w-4 animate-spin text-primary" />,
    Complete: <CheckCircle2 className="h-4 w-4 text-green-500" />,
    Error: <XCircle className="h-4 w-4 text-destructive" />
}
const statusVariants: Record<AudioJob['status'], "default" | "secondary" | "destructive" | "outline"> = {
    Pending: "secondary",
    Processing: "default",
    Complete: "secondary",
    Error: "destructive"
}


export const JobStatusTracker: FC<JobStatusTrackerProps> = ({ jobs }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <History className="h-6 w-6 text-primary" />
            Job History
        </CardTitle>
        <CardDescription>Status of your recent audio processing jobs.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72 w-full">
            {jobs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-8">
                    <FileAudio className="h-12 w-12 mb-4" />
                    <p>No jobs processed yet.</p>
                </div>
            ) : (
                <div className="space-y-4 pr-4">
                    {jobs.map(job => (
                        <div key={job.id} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent transition-colors">
                            <div className="flex items-center gap-4 overflow-hidden">
                                <div className="flex-shrink-0">{statusIcons[job.status]}</div>
                                <div className="overflow-hidden">
                                    <p className="font-semibold text-sm truncate">{job.fileName}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatDistanceToNow(job.timestamp, { addSuffix: true })}
                                    </p>
                                </div>
                            </div>
                            <Badge variant={statusVariants[job.status]} className="flex-shrink-0">{job.status}</Badge>
                        </div>
                    ))}
                </div>
            )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
