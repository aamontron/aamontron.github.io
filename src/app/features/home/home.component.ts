import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { NgOptimizedImage } from '@angular/common';
import { CatalogueService } from '../../services/catalogue.service';
import { InvitationCard, Category } from '../../models/invitation.model';
import { Observable } from 'rxjs';
import { TestimonialComponent } from '../testimonial/testimonial.component';
import { OptimizedUrlPipe, OptimizedSrcsetPipe } from '../../shared/pipes/optimized-url.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    NgOptimizedImage,
    OptimizedUrlPipe,
    OptimizedSrcsetPipe,
    TestimonialComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  featuredCards$: Observable<InvitationCard[]>;
  categories$: Observable<Category[]>;

  /** Data-style path of the hero banner image (converted by optimizedUrl/optimizedSrcset pipes) */
  readonly heroImageUrl = '/assets/images/cards/card-1-royal-wedding.jpeg';

  constructor(private catalogueService: CatalogueService) {
    this.featuredCards$ = this.catalogueService.getFeaturedInvitations();
    this.categories$ = this.catalogueService.getCategories();
  }

  ngOnInit(): void {}
}
