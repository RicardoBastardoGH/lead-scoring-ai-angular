import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LeadInput, PredictionResponse } from '../interfaces/lead.interface';

@Injectable({
  providedIn: 'root',
})
export class LeadService {
  private apiUrl = 'http://localhost:8000/predict';

  constructor(private http: HttpClient) {}

  predict(data: LeadInput) {
    return this.http.post<PredictionResponse>(this.apiUrl, data);
  }
}
