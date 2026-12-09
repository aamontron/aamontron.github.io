import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatRippleModule } from '@angular/material/core';
import { CatalogueService } from '../../services/catalogue.service';
import { BreakpointService } from '../../shared/services/breakpoint.service';
import { InvitationCard, Category } from '../../models/invitation.model';
import { Observable } from 'rxjs';
import { TestimonialComponent } from '../testimonial/testimonial.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatGridListModule,
    MatDividerModule,
    MatChipsModule,
    MatRippleModule,
    TestimonialComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  featuredCards$: Observable<InvitationCard[]>;
  categories$: Observable<Category[]>;
  gridCols$;
  // Gutter size for MatGridList - using the medium spacing token value
  gutterSize = '24px';

  constructor(
    private catalogueService: CatalogueService,
    private breakpointService: BreakpointService
  ) {
    this.featuredCards$ = this.catalogueService.getFeaturedInvitations();
    this.categories$ = this.catalogueService.getCategories();
    this.gridCols$ = this.breakpointService.gridCols$;
  }

  ngOnInit(): void {}
}
