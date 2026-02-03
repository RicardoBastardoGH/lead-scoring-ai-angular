export interface LeadInput {
  age: number;
  job: string;
  marital: string;
  education: string;
  balance: number;
  housing: string;
}

export interface PredictionResponse {
  prediction: number;
  probability_no: number;
  probability_yes: number;
  recommendation: string;
  // is_lead: boolean;
  // score: number;
  // recommendation: string;
}
