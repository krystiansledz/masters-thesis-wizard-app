import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ResultStep } from "@/config/types";

interface Props {
  step: ResultStep;
  history: { key: string; answer?: string }[];
}

export const WizardResultStep = ({ step, history }: Props) => {
  const data = getResultData(step, history);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>{data.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>{data.description}</p>
          {data.links && (
            <ul className="list-disc list-inside space-y-1">
              {data.links.map((l: any) => (
                <li key={l.href}>
                  <a
                    className="text-blue-600 underline"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

const getResultData = (
  step: ResultStep,
  history: { key: string; answer?: string }[]
) => {
  const replacePlaceholders = (text: string) =>
    text.replace(/{{(.*?)}}/g, (_, key) => {
      const historyStep = history.find(step => step.key === key.trim());
      return historyStep ? historyStep.answer || "" : "";
    });

  if ("rules" in step) {
    const data =
      step.rules.find(rule =>
        Object.entries(rule.if).every(
          ([key, value]) =>
            history.find(step => step.key === key)?.answer === value
        )
      ) ?? step.default;

    return {
      ...data,
      description: replacePlaceholders(data.description),
    };
  }

  return {
    ...step,
    description: replacePlaceholders(step.description),
  };
};
