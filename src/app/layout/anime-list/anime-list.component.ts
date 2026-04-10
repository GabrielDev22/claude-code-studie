import { Component, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DecimalPipe, CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { AnimeService } from '../../services/anime.service';
import { Anime, Pagination } from '../../models/anime.model';

@Component({
  selector: 'app-anime-list',
  standalone: true,
  imports: [DecimalPipe, CommonModule],
  templateUrl: './anime-list.component.html',
  styleUrl: './anime-list.component.scss',
})
export class AnimeListComponent implements OnInit, OnDestroy {
  private readonly animeService = inject(AnimeService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroy$ = new Subject<void>();
  private readonly searchSubject = new Subject<string>();

  animeList: Anime[] = [];
  pagination: Pagination | null = null;
  visiblePages: number[] = [];
  currentPage = 1;
  searchQuery = '';
  isLoading = false;
  hasError = false;
  readonly skeletonItems = Array(25).fill(0);

  ngOnInit(): void {
    this.setupSearch();
    this.loadAnime();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupSearch(): void {
    this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap((query) => {
          this.currentPage = 1;
          this.isLoading = true;
          this.hasError = false;
          return this.animeService.getAnimeList(this.currentPage, query);
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (response) => {
          this.animeList = response.data;
          this.pagination = response.pagination;
          this.visiblePages = this.buildVisiblePages();
          this.isLoading = false;
        },
        error: () => {
          this.hasError = true;
          this.isLoading = false;
        },
      });
  }

  loadAnime(): void {
    this.isLoading = true;
    this.hasError = false;
    this.animeService
      .getAnimeList(this.currentPage, this.searchQuery)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.animeList = response.data;
          this.pagination = response.pagination;
          this.visiblePages = this.buildVisiblePages();
          this.isLoading = false;
        },
        error: () => {
          this.hasError = true;
          this.isLoading = false;
        },
      });
  }

  onSearch(value: string): void {
    this.searchQuery = value;
    this.searchSubject.next(value);
  }

  goToPage(page: number): void {
    if (!this.pagination) return;
    if (page < 1 || page > this.pagination.last_visible_page) return;
    this.currentPage = page;
    this.loadAnime();
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  private buildVisiblePages(): number[] {
    if (!this.pagination) return [];
    const total = this.pagination.last_visible_page;
    const current = this.currentPage;
    const delta = 2;
    const pages: number[] = [];
    for (let i = Math.max(1, current - delta); i <= Math.min(total, current + delta); i++) {
      pages.push(i);
    }
    return pages;
  }
}
