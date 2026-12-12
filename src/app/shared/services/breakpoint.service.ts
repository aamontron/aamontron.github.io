import { Injectable } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, distinctUntilChanged, shareReplay } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BreakpointService {
  /**
   * Observable that emits the number of grid columns based on viewport width.
   * Uses Angular CDK BreakpointObserver for reliable breakpoint detection.
   */
  readonly gridCols$: Observable<number>;

  /**
   * Observable for simple breakpoint checks
   */
  readonly isMobile$: Observable<boolean>;
  readonly isTablet$: Observable<boolean>;
  readonly isDesktop$: Observable<boolean>;

  constructor(private breakpointObserver: BreakpointObserver) {
    this.gridCols$ = this.breakpointObserver
      .observe([
        Breakpoints.XSmall, // < 600px
        Breakpoints.Small, // 600px - 959px
        Breakpoints.Medium, // 960px - 1279px
        Breakpoints.Large, // 1280px - 1919px
        Breakpoints.XLarge, // >= 1920px
      ])
      .pipe(
        map((result) => {
          if (result.breakpoints[Breakpoints.XSmall]) {
            return 1; // < 600px
          }
          if (result.breakpoints[Breakpoints.Small]) {
            return 2; // 600px - 959px
          }
          if (result.breakpoints[Breakpoints.Medium]) {
            return 3; // 960px - 1279px
          }
          if (result.breakpoints[Breakpoints.Large]) {
            return 4; // 1280px - 1919px
          }
          return 5; // >= 1920px
        }),
        distinctUntilChanged(),
        shareReplay(1),
      );

    this.isMobile$ = this.breakpointObserver.observe(Breakpoints.XSmall).pipe(
      map((r) => r.matches),
      distinctUntilChanged(),
      shareReplay(1),
    );

    this.isTablet$ = this.breakpointObserver.observe(Breakpoints.Small).pipe(
      map((r) => r.matches),
      distinctUntilChanged(),
      shareReplay(1),
    );

    this.isDesktop$ = this.breakpointObserver
      .observe([Breakpoints.Medium, Breakpoints.Large, Breakpoints.XLarge])
      .pipe(
        map((r) => r.matches),
        distinctUntilChanged(),
        shareReplay(1),
      );
  }
}
