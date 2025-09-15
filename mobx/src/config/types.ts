type BaseStep = {
  type: "question" | "result";
  key: string;
};

export type StepKey = BaseStep["key"];

export type WizardConfig = {
  id: string;
  title: string;
  firstQuestion: string;
  questions: QuestionStep[];
  results: ResultStep[];
};

export type QuestionStep = {
  icon: string;
  type: "question";
  key: StepKey;
  question: string;
  options: {
    value: string;
    label: string;
  }[];
  goto: {
    rules?: {
      if: Condition;
      next: BaseStep;
    }[];
    default: BaseStep;
  };
};

type ResultStepDetails = {
  title: string;
  description: string;
  links: {
    label: string;
    href: string;
  }[];
};

export type ResultStep = {
  type: "result";
  key: StepKey;
} & (
  | ResultStepDetails
  | {
      rules: (ResultStepDetails & {
        if: Condition;
      })[];
      default: ResultStepDetails;
    }
);

type Condition = Record<string, string>;
