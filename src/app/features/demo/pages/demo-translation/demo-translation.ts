import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { LanguageSwitcher } from '@shared/components/language-switcher/language-switcher';
import { LanguageService } from '@shared/services/language.service';

@Component({
  selector: 'app-demo-translation',
  templateUrl: './demo-translation.html',
  styleUrl: './demo-translation.css',
  standalone: true,
  imports: [TranslatePipe, ButtonModule, CardModule, LanguageSwitcher]
})
export class DemoTranslation {
  private languageService = inject(LanguageService);

  get currentLang() {
    return this.languageService.currentLanguage();
  }

  switchLanguage(lang: 'en' | 'th') {
    this.languageService.setLanguage(lang);
  }
}
