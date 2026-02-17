import React from 'react';

export interface SurveyData {
  industry: string;
  department: string;
  kpi: string;
  challenge: string;
  strength: string;
  idealPartner: string;
}

export interface ProposalResult {
  partnerType: string;
  partnerExample: string;
  conceptPrefix: string; // New: e.g. "AI共創型"
  conceptTitle: string;  // New: e.g. "次世代ハイパーパーソナライゼーション..."
  conceptDescription: string;
  synergyLogic: string;
  nodeRole: string; 
  imageUrl?: string; // New: Base64 image data
}

export type Step = 'welcome' | 'survey' | 'processing' | 'result';

export interface QuestionOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface QuestionDef {
  key: keyof SurveyData;
  title: string;
  subtitle: string;
  options: QuestionOption[];
}