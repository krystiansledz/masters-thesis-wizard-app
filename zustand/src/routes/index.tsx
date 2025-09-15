import { createFileRoute } from "@tanstack/react-router";

import { Wizard } from "../components/wizard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONFIG } from "@/config";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <div className="min-h-screen flex justify-center bg-background pt-40">
      <Card className="w-full max-w-xl h-fit">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-semibold">
            Visa &amp; Entry Check
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Wizard config={CONFIG} />
        </CardContent>
      </Card>
    </div>
  );
}
