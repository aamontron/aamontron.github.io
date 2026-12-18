import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { NgOptimizedImage } from '@angular/common';
import { CatalogueService } from '../../services/catalogue.service';
import { WhatsAppService } from '../../services/whats-app.service';
import { InvitationCard, Category } from '../../models/invitation.model';
import { OptimizedUrlPipe } from '../../shared/pipes/optimized-url.pipe';
import { of } from 'rxjs';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatDividerModule,
    MatDatepickerModule,
    NgOptimizedImage,
    OptimizedUrlPipe,
  ],
  templateUrl: './enquiry.component.html',
  styleUrl: './enquiry.component.scss',
  providers: [provideNativeDateAdapter()],
})
export class EnquiryComponent implements OnInit {
  card?: InvitationCard;
  enquiryForm: FormGroup;
  isSubmitted: boolean = false;
  whatsAppUrl: string = '';
  popupBlocked: boolean = false;
  categories: Category[] = [];
  categoryName: string = '';

  private readonly seoService = inject(SeoService);
  private readonly catalogueService = inject(CatalogueService);
  private readonly whatsAppService = inject(WhatsAppService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  constructor() {
    this.enquiryForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      customerPhone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{10,15}$/)]],
      eventDate: ['', [Validators.required]],
      quantity: [100, [Validators.required, Validators.min(10)]],
      customNotes: [''],
    });
  }

  ngOnInit(): void {
    // Load categories to map categoryId -> category name
    this.catalogueService.getCategories().subscribe((categories) => {
      this.categories = categories;
    });

    const cardId = this.route.snapshot.paramMap.get('cardId');
    if (cardId) {
      this.catalogueService.getCardById(cardId).subscribe((card) => {
        this.card = card;
        // Look up the human-readable category name
        if (card && this.categories.length > 0) {
          const cat = this.categories.find((c) => c.id === card.categoryId);
          this.categoryName = cat ? cat.name : card.categoryId;
        }

        // Set SEO meta tags for enquiry page (noindex)
        if (card) {
          this.seoService.setEnquiryMeta(card);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.enquiryForm.valid && this.card) {
      const formValue = this.enquiryForm.value;
      const payload = {
        cardId: this.card.code,
        cardTitle: this.card.title,
        category: this.categoryName,
        customerName: formValue.customerName,
        customerPhone: formValue.customerPhone,
        eventDate:
          formValue.eventDate instanceof Date
            ? formValue.eventDate.toDateString()
            : formValue.eventDate,
        quantity: formValue.quantity,
        customNotes: formValue.customNotes,
      };

      this.whatsAppUrl = this.whatsAppService.buildEnquiryUrl(payload);
      const success = this.whatsAppService.openWhatsApp(payload);

      this.isSubmitted = true;
      this.popupBlocked = !success;
    }
  }
}
