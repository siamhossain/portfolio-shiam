import { Card, CardDescription, CardHeader, CardTitle } from "@/ui/card";

/** Temporary content until each page is built (step 2–3 of the redesign). */
export function PagePlaceholder({ title }: { title: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Coming soon in the dashboard redesign.</CardDescription>
      </CardHeader>
    </Card>
  );
}
