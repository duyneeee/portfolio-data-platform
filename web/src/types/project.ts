export interface LocalizedText {
  en: string;
  vi: string;
}

export interface CaseStudyMetric {
  label: LocalizedText;
  value: string;
  delta?: string;
}

export interface LineageNode {
  id: string;
  label: string;
  layer: "source" | "raw" | "stg" | "mart" | "serve";
}

export interface ModelTableSpec {
  name: string;
  layer: "raw" | "stg" | "mart" | "dim" | "fact";
  grain: LocalizedText;
  keys: string;
}

export interface DesignDecision {
  decision: LocalizedText;
  rationale: LocalizedText;
  tradeoff: LocalizedText;
}

export interface DataQualityAssertion {
  check: string;
  rule: LocalizedText;
  status: string;
}

export interface ProjectCaseStudy {
  slug: string;
  order: number;
  featured: boolean;
  status: "live" | "synthetic";
  category: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  tagline: LocalizedText;
  stack: string[];
  metricsHighlight: CaseStudyMetric[];
  sqlPreview: {
    filename: string;
    title: LocalizedText;
    code: string;
  };
  lineageNodes: LineageNode[];
  links: {
    live?: string;
    repo?: string;
  };
  caseStudy: {
    contextProblem: LocalizedText;
    impact: {
      summary: LocalizedText;
      metrics: CaseStudyMetric[];
    };
    dataModelLineage: {
      description: LocalizedText;
      tables: ModelTableSpec[];
    };
    designDecisions: DesignDecision[];
    dataQualityTests: DataQualityAssertion[];
    resultsLessons: {
      results: LocalizedText;
      lessons: LocalizedText[];
    };
    plainEnglishSummary: LocalizedText;
  };
}
