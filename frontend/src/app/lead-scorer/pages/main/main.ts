import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule } from 'primeng/autocomplete';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LeadService } from '../../services/lead.service';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { KnobModule } from 'primeng/knob';
import { DialogModule } from 'primeng/dialog';
import { PredictionResponse } from '../../interfaces/lead.interface';
// import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-main',
  imports: [
    CardModule,
    DividerModule,
    InputNumberModule,
    AutoCompleteModule,
    ButtonModule,
    SelectModule,
    ProgressSpinnerModule,
    KnobModule,
    ReactiveFormsModule,
    FormsModule,
    DialogModule,
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  private leadService = inject(LeadService);
  private cdr = inject(ChangeDetectorRef);
  private fb = inject(FormBuilder);

  visible: boolean = false;

  leadForm: FormGroup = this.fb.group({
    age: [35, [Validators.required, Validators.min(18)]],
    job: ['management', Validators.required],
    marital: ['married', Validators.required],
    education: ['tertiary', Validators.required],
    balance: [2500, Validators.required],
    housing: ['no', Validators.required],
  });
  prediction: PredictionResponse = {
    probability_no: 0,
    probability_yes: 0,
    prediction: 0,
    recommendation: '',
  };
  score: number = 0;
  loading = false;

  jobOptions = [
    'management',
    'technician',
    'entrepreneur',
    'blue-collar',
    'retired',
    'admin.',
    'services',
    'self-employed',
    'unemployed',
    'student',
    'housemaid',
    'unknown',
  ];
  maritalOptions = ['married', 'single', 'divorced'];
  educationLevels = ['primary', 'secondary', 'tertiary', 'unknown'];

  ngOnInit() {
    // this.leadForm = this.fb.group({
    //   age: [35, [Validators.required, Validators.min(18)]],
    //   job: [null, Validators.required],
    //   marital: [null, Validators.required],
    //   education: [null, Validators.required],
    //   balance: [2500, Validators.required],
    //   housing: ['no', Validators.required],
    // });
  }
  async onSubmit() {
    // console.log(this.leadForm.value);
    // console.log('Form is valid: ', this.leadForm.valid);

    if (this.leadForm.valid) {
      this.loading = true;

      console.log('*********');
      this.leadService.predict(this.leadForm.value).subscribe(
        (res: PredictionResponse) => {
          // Simulamos una latencia de 800ms para mejorar la UX de la "IA analizando"
          console.log(res);
          setTimeout(() => {
            // this.prediction = { ...res, score: Math.round(res.probability_yes * 100) };
            this.prediction = { ...res };
            console.log('********');
            console.log('Predictions: ', this.prediction);
            this.score = Math.round(res.probability_yes * 100);
            this.loading = false;
            this.visible = true;
            this.cdr.detectChanges(); // Manually trigger change detection
            // this.loading = false;
          }, 200);

          // prediction:0
          // probability_no:0.9010193160408211
          // probability_yes:0.09898068395917886
          // recommendation:"Standard Follow-up"
        },
        // error: () => (this.loading = false),
      );
    }
  }
}
