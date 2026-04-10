import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnimeListResponse } from '../models/anime.model';

@Injectable({ providedIn: 'root' })
export class AnimeService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.jikan.moe/v4/anime';

  getAnimeList(page: number = 1, query: string = ''): Observable<AnimeListResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', '25');

    if (query.trim()) {
      params = params.set('q', query.trim());
    }

    return this.http.get<AnimeListResponse>(this.baseUrl, { params });
  }
}
