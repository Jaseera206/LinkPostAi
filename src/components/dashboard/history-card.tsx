import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Post } from "@/types";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Paperclip } from "lucide-react";

interface HistoryCardProps {
  posts: Post[];
}

export function HistoryCard({ posts }: HistoryCardProps) {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">Post History</CardTitle>
        <CardDescription>A log of your recent post activity.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead className="w-[50%]">Content</TableHead>
              <TableHead>Media</TableHead>
              <TableHead className="text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.length > 0 ? posts.map((post) => (
              <TableRow key={post.id}>
                <TableCell>
                  <Badge
                    className={cn({
                      "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800": post.status === "Draft",
                      "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800": post.status === "Published",
                      "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800": post.status === "Failed",
                    })}
                    variant="secondary"
                  >
                    {post.status}
                  </Badge>
                </TableCell>
                <TableCell>{post.destination}</TableCell>
                <TableCell>
                    <p className="truncate font-medium">{post.content}</p>
                </TableCell>
                <TableCell>
                  {post.media_url && <Paperclip className="h-4 w-4" />}
                </TableCell>
                <TableCell className="text-right">{format(post.timestamp, "MMM d, yyyy")}</TableCell>
              </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                        No posts yet. Generate one to get started!
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
