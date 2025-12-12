import { Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type Language = 'en' | 'th';

export interface LanguageOption {
  code: Language;
  label: string;
  flag: string;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly STORAGE_KEY = 'app_language';

  readonly languages: LanguageOption[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'th', label: 'ไทย', flag: '🇹🇭' }
  ];

  readonly currentLanguage = signal<Language>(this.getInitialLanguage());

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
    this.translate.use(this.currentLanguage());
  }

  private getInitialLanguage(): Language {
    const stored = localStorage.getItem(this.STORAGE_KEY) as Language;
    if (stored && this.languages.some(l => l.code === stored)) {
      return stored;
    }
    const browserLang = navigator.language.split('-')[0] as Language;
    return this.languages.some(l => l.code === browserLang) ? browserLang : 'en';
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.set(lang);
    this.translate.use(lang);
    localStorage.setItem(this.STORAGE_KEY, lang);
  }

  getCurrentLanguageOption(): LanguageOption {
    return this.languages.find(l => l.code === this.currentLanguage()) || this.languages[0];
  }
}
