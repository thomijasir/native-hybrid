import type { Component, JSX } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import {
  DocsOnlyRecommendation,
  ErrorListSection,
  PayloadSection,
  ResultSection,
  UsageSection,
} from "./shared";

export type DocsOnlyConfig = {
  usageCode: string;
  payloadDescription: JSX.Element;
  payloadFields: [string, string][];
  resultDescription?: JSX.Element;
  resultFields: [string, string][];
  recommendation: string;
  recommendationCode: string;
  errors: string[];
};

export const createDocsOnlyPlayground = (
  config: DocsOnlyConfig,
): Component<UrbPlaygroundProps> => {
  const Playground: Component<UrbPlaygroundProps> = () => {
    return (
      <>
        <UsageSection code={config.usageCode} />
        <PayloadSection
          description={config.payloadDescription}
          fields={config.payloadFields}
        />
        <ResultSection
          description={config.resultDescription}
          fields={config.resultFields}
        />
        <DocsOnlyRecommendation
          recommendation={config.recommendation}
          code={config.recommendationCode}
        />
        <ErrorListSection errors={config.errors} />
      </>
    );
  };

  return Playground;
};
