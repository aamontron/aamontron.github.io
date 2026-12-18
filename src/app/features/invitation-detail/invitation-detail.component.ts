import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { NgOptimizedImage } from '@angular/common';
import { CatalogueService } from '../../services/catalogue.service';
import { InvitationCard, Category } from '../../models/invitation.model';
import { OptimizedUrlPipe, OptimizedSrcsetPipe } from '../../shared/pipes/optimized-url.pipe';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-invitation-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    NgOptimizedImage,
    OptimizedUrlPipe,
    OptimizedSrcsetPipe,
  ],
  templateUrl: './invitation-detail.component.html',
  styleUrl: './invitation-detail.component.scss',
})
export class InvitationDetailComponent implements OnInit {
  card?: InvitationCard;
  selectedImage: string = '';

  private readonly seoService = inject(SeoService);
  private readonly catalogueService = inject(CatalogueService);
  private readonly route = inject(ActivatedRoute);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.catalogueService.getCardById(id).subscribe((card) => {
        this.card = card;
        if (card) {
          this.selectedImage = card.imageUrl;

          // Get category name for SEO
          this.catalogueService.getCategoryById(card.categoryId).subscribe((category) => {
            // Set SEO meta tags for card detail page
            this.seoService.setCardDetailMeta(card, category?.name);

            // Inject BreadcrumbList JSON-LD
            this.seoService.injectBreadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Catalogue', url: '/catalogue' },
              { name: card.title, url: `/card/${card.id}` },
            ]);
          });
        }
      });
    }
  }

  selectImage(img: string): void {
    this.selectedImage = img;
  }
}
