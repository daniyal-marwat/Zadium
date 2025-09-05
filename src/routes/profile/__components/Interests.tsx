import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Interests({ interests }: { interests: string[] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Interests</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {interests.map((interest, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs"
            >
              {interest}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
