import { Component, inject } from '@angular/core';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { LanguageService, Language, LanguageOption } from '@shared/services/language.service';

@Component({
  selector: 'app-language-switcher',
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
  standalone: true,
  imports: [SelectModule, FormsModule]
})
export class LanguageSwitcher {
  private languageService = inject(LanguageService);

  readonly languages = this.languageService.languages;

  get selectedLanguage(): LanguageOption {
    return this.languageService.getCurrentLanguageOption();
  }

  set selectedLanguage(option: LanguageOption) {
    this.languageService.setLanguage(option.code);
  }
}
