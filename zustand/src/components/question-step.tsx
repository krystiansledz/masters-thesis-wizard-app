import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { QuestionStep } from "@/config/types";

interface Props {
  step: QuestionStep;
  onAnswer: (val: string) => void;
  history: { key: string; answer?: string }[];
}

export const WizardQuestionStep = ({ step, onAnswer, history }: Props) => (
  <div className="space-y-4">
    <p className="text-lg font-medium mb-2">{step.question}</p>
    <RadioGroup
      key={step.key}
      defaultValue={
        history.find(historyStep => historyStep.key === step.key)?.answer
      }
      className="space-y-2"
    >
      {step.options.map(option => (
        <div
          key={step.key + option.value}
          onClick={() => onAnswer(option.value)}
          className="flex items-center space-x-3 p-2 border rounded-lg cursor-pointer"
        >
          <RadioGroupItem
            key={option.value}
            value={option.value}
            id={option.value}
          />
          <label htmlFor={option.value} className="cursor-pointer">
            {option.label}
          </label>
        </div>
      ))}
    </RadioGroup>
  </div>
);
