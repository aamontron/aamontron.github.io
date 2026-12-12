import { Component, DestroyRef, inject, input, signal, effect } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, Subject, startWith } from 'rxjs';
import { switchMap } from 'rxjs/operators';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { NgFor, NgIf } from '@angular/common';

import { Testimonial } from '../../models/testimonial.model';
import testimonialsData from '../../data/testimonials.json';

const AUTOPLAY_MS = 5000;

@Component({
  selector: 'app-testimonial',
  standalone: true,
  imports: [MatCardModule, MatIconModule, MatDividerModule, NgFor, NgIf],
  templateUrl: './testimonial.component.html',
  styleUrl: './testimonial.component.scss',
})
export class TestimonialComponent {
  readonly heading = input<string>('What Our Customers Say');
  readonly subheading = input<string>('Real feedback from families who celebrated with Aamontron');

  readonly testimonials: Testimonial[] = testimonialsData as Testimonial[];
  readonly autoplay = input<boolean>(true);

  readonly activeIndex = signal(0);
  readonly visibleCount = signal<number>(this.getVisibleCount());
  private readonly destroyRef = inject(DestroyRef);
  private readonly pause$ = new Subject<void>();

  /** Total number of "pages" in the carousel */
  get totalSlides(): number {
    return Math.ceil(this.testimonials.length / this.visibleCount());
  }

  /** Check if we can go to previous slide */
  get canGoPrev(): boolean {
    return this.activeIndex() > 0;
  }

  /** Check if we can go to next slide */
  get canGoNext(): boolean {
    return this.activeIndex() < this.totalSlides - 1;
  }

  /** Array of indices for navigation dots */
  get dots(): number[] {
    return Array.from({ length: this.totalSlides }, (_, i) => i);
  }

  /** Extract initials from a name (max 2 letters) */
  get initials(): (name: string) => string {
    return (name: string): string =>
      name
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
  }

  /** Generate array of filled star indices */
  fullStars(rating: number | undefined): number[] {
    if (!rating) return [];
    return Array.from({ length: Math.floor(rating) }, (_, i) => i);
  }

  /** Check if there's a half star to display */
  halfStar(rating: number | undefined): boolean {
    return !!rating && rating % 1 >= 0.5;
  }

  /** Generate array of empty star indices */
  emptyStars(rating: number | undefined): number[] {
    if (!rating) return [];
    const filled = Math.ceil(rating);
    return Array.from({ length: 5 - filled }, (_, i) => i);
  }

  /** Determine how many testimonials are visible based on screen width */
  private getVisibleCount(): number {
    if (typeof window !== 'undefined' && window.innerWidth <= 600) {
      return 1;
    }
    return 2;
  }

  /** Handle resize events and update visibleCount */
  private handleResize(): void {
    const newCount = this.getVisibleCount();
    const oldCount = this.visibleCount();

    if (newCount !== oldCount) {
      this.visibleCount.set(newCount);
      // Reset to first slide when view mode changes
      this.activeIndex.set(0);
    }
  }

  constructor() {
    // Initialize with correct visible count
    this.visibleCount.set(this.getVisibleCount());

    // Set up resize listener with effect
    effect(() => {
      this.visibleCount(); // Trigger effect on change
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', () => this.handleResize());
    }

    if (this.autoplay()) {
      this.pause$
        .pipe(
          startWith(null),
          switchMap(() => interval(AUTOPLAY_MS).pipe(takeUntilDestroyed(this.destroyRef))),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe(() => {
          if (this.canGoNext) {
            this.next();
          } else {
            this.goTo(0); // Loop back to start
          }
        });
    }
  }

  /** Navigate to next slide */
  next(): void {
    if (this.canGoNext) {
      this.activeIndex.update((i) => i + 1);
    }
  }

  /** Navigate to previous slide */
  prev(): void {
    if (this.canGoPrev) {
      this.activeIndex.update((i) => i - 1);
    }
  }

  /** Navigate to specific slide by index */
  goTo(index: number): void {
    if (index >= 0 && index < this.totalSlides) {
      this.activeIndex.set(index);
    }
  }

  /** Pause the autoplay */
  pause(): void {
    this.pause$.next();
  }

  /** Resume the autoplay */
  resume(): void {
    this.pause$.next();
  }

  /** Handle keyboard navigation on dots */
  onKeydown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.goTo(index);
    }
  }

  /** Get the track transform percentage - each slide shifts by visibleCount items */
  getTrackTransform(): string {
    const percentPerSlide = 100 / this.visibleCount();
    return `translateX(-${this.activeIndex() * percentPerSlide}%)`;
  }
}
