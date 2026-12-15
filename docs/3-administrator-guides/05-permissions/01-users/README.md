---
title: Użytkownicy
description: Jak dodawać, edytować, importować i dezaktywować użytkowników w YetiForce. Opis pól, ról, haseł, 2FA, LDAP, masowych akcji, importu i eksportu kont.
keywords:
  - Użytkownicy
  - zarządzanie użytkownikami
  - dodawanie użytkownika
  - konto użytkownika
  - reset hasła
  - uwierzytelnianie dwuskładnikowe 2FA
  - LDAP
  - import użytkowników
  - Panel konfiguracyjny
  - YetiForce
tags:
  - Użytkownicy
  - Uprawnienia
  - Bezpieczeństwo
preview: user_list.jpg
---

Moduł `Użytkownicy` w YetiForce służy do zarządzania kontami wszystkich osób, które logują się do systemu – zarówno użytkowników standardowych, jak i administratorów. Każde konto ma przypisaną rolę, która decyduje o zakresie dostępu do danych, oraz indywidualne ustawienia (język, strefa czasowa, formaty dat i liczb, metoda logowania).

Moduł znajduje się w `Konfiguracja systemu → Uprawnienia → Użytkownicy`.

:::tip Najważniejsze w skrócie

- Uprawnienia użytkownika wynikają z przypisanej [roli](/administrator-guides/permissions/roles/) i powiązanych z nią [profili](/administrator-guides/permissions/profiles/).
- Usunięcie użytkownika nie kasuje jego danych – konto zostaje oznaczone jako `Nieaktywny`.
- Konto administratora należy wykorzystywać wyłącznie do zarządzania systemem, a nie do codziennej pracy.
- Dostępne metody logowania: `Hasło`, `LDAP`, `Hasło + 2FA`, `LDAP + 2FA`.

:::

## Lista użytkowników

![Lista użytkowników w YetiForce z rozwiniętym menu Akcje](user_list.jpg)

Lista prezentuje konta wraz z najważniejszymi informacjami: imię, nazwisko, rola, nazwa użytkownika (login), status, uprawnienia administratora, metoda uwierzytelniania, wymuszenie zmiany hasła oraz data ostatniej zmiany hasła. Każdą kolumnę można filtrować za pomocą pól wyszukiwania w wierszu nagłówka.

Lista rozwijana nad tabelą pozwala szybko przełączać widok:

- **Aktywni użytkownicy** – konta, które mogą logować się do systemu (widok domyślny),
- **Nieaktywni użytkownicy** – konta wyłączone lub usunięte,
- **Użytkownicy, którzy muszą zmienić hasło** – konta z wymuszoną zmianą hasła przy najbliższym logowaniu.

### Menu Akcje

Przycisk `Akcje` udostępnia operacje wykonywane na wielu kontach jednocześnie. Przed użyciem akcji masowej zaznacz użytkowników na liście.

1. **Masowa edycja** – zmiana wartości wybranych pól (np. roli, statusu, strefy czasowej) dla wielu kont naraz. Pola są pogrupowane w zakładki odpowiadające blokom formularza użytkownika.
2. **Masowo resetuj hasło** – wysyła zaznaczonym użytkownikom wiadomości umożliwiające ustawienie nowego hasła.
3. **Masowe wyłączanie 2FA** – wyłącza uwierzytelnianie dwuskładnikowe dla zaznaczonych kont, np. gdy użytkownik utracił dostęp do aplikacji generującej kody.
4. **Importowanie rekordów** – masowe dodawanie lub aktualizacja kont z pliku (szczegóły w sekcji [Import użytkowników](#import-użytkowników)).
5. **Eksportowanie rekordów** – pobranie danych zaznaczonych lub wszystkich aktywnych użytkowników do pliku.

![Okno masowej edycji użytkowników](user_mass_edit.jpg)

:::warning

Resetowanie hasła (pojedyncze i masowe) wymaga skonfigurowanego, aktywnego konta SMTP dla powiadomień systemowych. Bez niego system wyświetli komunikat: _System nie może zresetować hasła ponieważ nie ma aktywnego konta SMTP dla powiadomień systemowych_.

:::

### Akcje dla pojedynczego użytkownika

Ikona menu (☰) przy każdym wierszu listy rozwija przyciski:

- **Szczegóły** – podgląd wszystkich ustawień konta,
- **Edycja** – zmiana danych użytkownika,
- **Duplikat** – utworzenie nowego konta na podstawie istniejącego (wygodne przy dodawaniu osób o takich samych ustawieniach),
- **Usuń rekord z systemu** – dezaktywacja konta (patrz [Usuwanie i dezaktywacja użytkownika](#usuwanie-i-dezaktywacja-użytkownika)).

## Jak dodać nowego użytkownika

![Formularz tworzenia nowego użytkownika w YetiForce](user_add.jpg)

1. Przejdź do `Konfiguracja systemu → Uprawnienia → Użytkownicy`.
2. Kliknij `Dodaj użytkownika`.
3. Uzupełnij wymagane pola (oznaczone gwiazdką `*`): `Nazwa użytkownika`, `Nazwisko`, `Rola`, `Status`, `Hasło`, `Potwierdź hasło` oraz `Mail podstawowy`.
4. Sprawdź ustawienia regionalne: format daty i godziny, strefę czasową, walutę oraz język.
5. Wybierz `Metodę uwierzytelniania` w bloku **Uwierzytelnianie**.
6. Kliknij `Zapisz`.

Najważniejszym polem z punktu widzenia uprawnień jest `Rola` – definiuje ona, do jakich danych i modułów użytkownik będzie miał dostęp. Rolę i jej profile należy przygotować przed dodaniem kont.

:::caution

Nie pracuj na co dzień na koncie z zaznaczoną opcją `Administrator`. Konto administratora omija ograniczenia uprawnień i powinno służyć wyłącznie do konfiguracji systemu. Do codziennej pracy utwórz osobne konto z odpowiednią rolą.

:::

### Pola formularza użytkownika

Formularz podzielony jest na bloki. Poniżej opisano najważniejsze pola.

#### Informacje podstawowe

| Pole                 | Opis                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Nazwa użytkownika    | Unikalny login używany podczas logowania. Przy integracji z LDAP login musi być identyczny w obu systemach.                          |
| Administrator        | Nadaje kontu uprawnienia administratora systemu.                                                                                     |
| Imię, Nazwisko       | Dane osobowe użytkownika wyświetlane w systemie (np. jako właściciel rekordu).                                                       |
| Rola                 | Rola w strukturze organizacyjnej, która określa uprawnienia do danych. Więcej: [Role](/administrator-guides/permissions/roles/).     |
| Status               | `Aktywny` lub `Nieaktywny`. Nieaktywny użytkownik nie może się zalogować i nie można mu przypisywać rekordów.                        |
| Hasło, Potwierdź hasło | Hasło musi spełniać zasady polityki haseł ustawione w `Konfiguracja systemu → Bezpieczeństwo → Hasła - konfiguracja`.              |

#### Informacje kontaktowe

| Pole                      | Opis                                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Mail podstawowy           | Główny adres e-mail (wymagany), wykorzystywany m.in. przy resetowaniu hasła i wysyłce powiadomień.                         |
| Email dodatkowy           | Opcjonalny drugi adres e-mail.                                                                                             |
| Telefon podstawowy        | Numer telefonu z wyborem kraju (prefiksu) i polem na informacje dodatkowe.                                                 |
| Wewnętrzny numer telefonu | Numer wewnętrzny, np. w firmowej centrali telefonicznej.                                                                   |
| Zgoda na kontakt mailowy  | Pozwala uwzględnić użytkownika w wiadomościach wysyłanych przez zadania przepływu pracy (np. „Wyślij e-mail z szablonu”). |

#### Konfiguracja kalendarza

| Pole                                         | Opis                                                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Format daty                                  | Jeden z 9 formatów. Zalecany format to `rrrr-mm-dd`, najlepiej wspólny dla wszystkich użytkowników.                        |
| Format godziny                               | `12` lub `24` godziny (zalecany: `24`).                                                                                   |
| Strefa czasowa                               | Wszystkie daty i godziny są przeliczane ze strefy domyślnej systemu na strefę użytkownika.                                |
| Pierwszy dzień tygodnia                      | Dzień, od którego zaczyna się tydzień w kalendarzu.                                                                       |
| Domyślny widok kalendarza                    | `Dziś`, `Aktualny tydzień`, `Aktualny miesiąc` lub `Aktualny rok`.                                                        |
| Domyślny rodzaj / status terminu             | Wartości ustawiane automatycznie dla nowych wpisów w kalendarzu (np. `Spotkanie`, `Planowane`).                           |
| Format daty podglądu                         | `Pełna data czas` lub `Ile upłynęło czasu` (np. „6 godzin temu”).                                                         |
| Częstotliwość powiadomień                    | Jak często użytkownik otrzymuje powiadomienia (od 1 minuty do 1 dnia).                                                    |
| Domyślny czas trwania pozostałych zdarzeń    | Czas trwania w minutach dla każdego rodzaju zdarzenia (`Telefon`, `Spotkanie`, `Zadanie`).                                |
| Wybierz wszystkich użytkowników domyślnie    | Po zaznaczeniu kalendarz domyślnie pokazuje wydarzenia wszystkich użytkowników.                                           |

#### Konfiguracja pól waluty i numerycznych

Blok określa sposób wyświetlania liczb i kwot: domyślną walutę, separator dziesiętny, położenie symbolu waluty (`$1.0` lub `1.0$`), wzorzec i separator grupowania cyfr, liczbę miejsc po przecinku oraz opcję `Obcinaj końcowe zera`.

#### Konfiguracja czasu pracy

`Godzina rozpoczęcia pracy` i `Godzina zakończenia pracy` są wykorzystywane przy automatycznym planowaniu wydarzeń w kalendarzu.

#### Układ graficzny

| Pole                     | Opis                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Język                    | Język interfejsu użytkownika (nie dotyczy ekranu logowania).                                  |
| Wysokość wiersza         | Odstępy między wierszami na listach.                                                          |
| Menu domyślnie rozwinięte | Po zaznaczeniu menu użytkownika i administratora jest domyślnie rozwinięte.                  |
| Domyślny widok rekordu   | `Podsumowanie` lub `Szczegóły` – dla modułów obsługujących wiele widoków rekordu.             |
| Skórka                   | Motyw graficzny (domyślnie `Twilight`).                                                       |
| Zdjęcie                  | Zdjęcie użytkownika widoczne m.in. na czacie i na listach.                                    |

#### Uwierzytelnianie

Pole `Metoda uwierzytelniania` określa sposób logowania:

- **Hasło** – logowanie loginem i hasłem przechowywanym w YetiForce,
- **LDAP** – weryfikacja hasła w zewnętrznym katalogu (np. Active Directory), konfigurowana w `Konfiguracja systemu → Integracja → Uwierzytelnianie`,
- **Hasło + 2FA** oraz **LDAP + 2FA** – dodatkowo wymagany jednorazowy kod (uwierzytelnianie dwuskładnikowe). Ustawienia 2FA znajdują się w `Konfiguracja systemu → Bezpieczeństwo → Uwierzytelnianie wielopoziomowe (2FA)`.

#### Pozostałe bloki

- **Integracja z pocztą e-mail** – akcje skanera poczty i pola relacji dla [panelu integracji z Outlookiem](/administrator-guides/integration/mail-integration-panel/outlook/), wybór kompozytora poczty (domyślny klient przeglądarki lub wewnętrzny klient Roundcube) oraz opcja otwierania klienta poczty w nowym oknie.
- **Centrala telefoniczna** – wybór [centrali PBX](/administrator-guides/integration/pbx/) używanej przez użytkownika.
- **Integracja z DAV** – zakres synchronizacji kontaktów (CardDAV) i kalendarza (CalDAV), np. tylko rekordy, których użytkownik jest właścicielem, oraz domyślny kraj dla prefiksów numerów telefonów.
- **Ustawienia wyszukiwania globalnego** – domyślny moduł i sposób wyszukiwania (`Zawiera`, `Rozpoczyna się od` itp.).
- **Automatyczny przydział rekordów** – dostępność użytkownika, zgoda na automatyczne przypisywanie rekordów oraz limit otwartych rekordów w module. Więcej: [Automatyczny przydział rekordów](/administrator-guides/permissions/auto-assign-records/).
- **Więcej informacji** – opis oraz pole `Raportuj do` (przełożony).

## Szczegóły użytkownika

![Widok szczegółów konta użytkownika w YetiForce](user_detail.jpg)

Widok szczegółów prezentuje wszystkie ustawienia konta. Pola można edytować bezpośrednio na liście (ikona ołówka). W prawym górnym rogu dostępne są przyciski:

- **Zmień hasło** – ustawienie nowego hasła przez administratora,
- **Resetuj hasło** – wysłanie do użytkownika wiadomości z linkiem do ustawienia nowego hasła (wymaga aktywnego konta SMTP),
- **Edycja** – pełny formularz edycji konta,
- **Usuń** – dezaktywacja konta,
- **Więcej → Zmień Access Key** – wygenerowanie nowego klucza dostępu użytkownika.

### Zmiana hasła użytkownika

![Okno zmiany hasła użytkownika](user_change_password.jpg)

Gdy administrator zmienia hasło innego użytkownika, system wymusza na nim zmianę hasła przy pierwszym logowaniu. W oknie wyświetlane są aktualne wymagania polityki haseł (np. minimalna i maksymalna długość).

Jeżeli administrator utracił dostęp do systemu, hasło można zresetować z poziomu serwera – zobacz [Jak zresetować hasło użytkownika bez dostępu do systemu YetiForce](/developer-guides/faq/how-to-reset-user-password-without-access-to-yetiforce-system/).

## Usuwanie i dezaktywacja użytkownika

Usunięcie użytkownika nie kasuje go fizycznie z bazy danych. Po potwierdzeniu operacji:

- konto otrzymuje status `Nieaktywny`,
- użytkownik nie może się zalogować,
- nie można przypisywać do niego nowych rekordów,
- dotychczasowe rekordy i historia zmian pozostają w systemie.

Nieaktywne konta są widoczne po wybraniu filtra **Nieaktywni użytkownicy**. Aby przywrócić dostęp, zmień status konta na `Aktywny`.

## Import użytkowników

![Kreator importu użytkowników w YetiForce](user_import.jpg)

Import pozwala dodać lub zaktualizować wiele kont naraz. Kreator składa się z trzech kroków:

1. **Wybór pliku** – obsługiwane formaty: `.CSV`, `.XML`, `.ZIP`.
2. **Określenie formatu** – rodzaj pliku, kodowanie (np. `UTF-8`, `Windows-1250`), znak rozdzielający (przecinek lub średnik) i informacja, czy plik zawiera nagłówki.
3. **Obsługa duplikatów** (opcjonalnie) – wybór pól, po których system rozpoznaje istniejące konta (np. `Nazwisko`, `Imię`), oraz sposób postępowania z duplikatami:
   - `Pomiń` – istniejące konto pozostaje bez zmian,
   - `Nadpisz` – zapisuje wszystkie wartości z pliku, także puste (jeśli pole nie jest wymagane),
   - `Połącz` – aktualizuje wartości, ale nie nadpisuje ich pustymi danymi z pliku,
   - `Uzupełnij` – uzupełnia tylko puste pola w istniejącym koncie.

:::tip

Najprostszy sposób na przygotowanie poprawnego pliku importu to wyeksportowanie istniejących użytkowników i użycie pliku jako szablonu. Format importowanych danych powinien być zgodny z formatem eksportu.

:::

## Eksport użytkowników

![Okno eksportu użytkowników](user_export.jpg)

Eksport pozwala pobrać dane zaznaczonych lub wszystkich użytkowników. Eksportowane są wyłącznie konta aktywne.

## Najczęściej zadawane pytania

<details>
<summary>Jak nadać użytkownikowi uprawnienia do określonych modułów?</summary>

Uprawnienia nie są ustawiane bezpośrednio na koncie użytkownika. Przypisz użytkownikowi odpowiednią [rolę](/administrator-guides/permissions/roles/), a w roli wskaż [profile](/administrator-guides/permissions/profiles/), które określają dostęp do modułów, pól i akcji. Użytkowników można też łączyć w [grupy](/administrator-guides/permissions/groups/).

</details>

<details>
<summary>Czy usunięcie użytkownika usuwa jego rekordy?</summary>

Nie. Usunięty użytkownik otrzymuje status `Nieaktywny` – nie może się zalogować, ale wszystkie jego rekordy pozostają w systemie.

</details>

<details>
<summary>Dlaczego nie mogę zresetować hasła użytkownika?</summary>

Resetowanie hasła wymaga aktywnego konta SMTP dla powiadomień systemowych. Skonfiguruj konto pocztowe lub użyj opcji `Zmień hasło`, aby ręcznie ustawić nowe hasło.

</details>

<details>
<summary>Jak wyłączyć 2FA dla użytkownika, który utracił telefon?</summary>

Zaznacz użytkownika na liście i wybierz `Akcje → Masowe wyłączanie 2FA`. Przy następnym logowaniu użytkownik będzie mógł ponownie skonfigurować uwierzytelnianie dwuskładnikowe.

</details>

<details>
<summary>Jak wymusić okresową zmianę hasła?</summary>

Zasady haseł (długość, złożoność, okres ważności) ustawia się w `Konfiguracja systemu → Bezpieczeństwo → Hasła - konfiguracja`. Użytkowników, którzy muszą zmienić hasło, można wyświetlić filtrem **Użytkownicy, którzy muszą zmienić hasło**.

</details>

## Powiązane tematy

- [Role](/administrator-guides/permissions/roles/)
- [Profile](/administrator-guides/permissions/profiles/)
- [Grupy](/administrator-guides/permissions/groups/)
- [Blokady](/administrator-guides/permissions/locks/)
- [Tutoriale wideo: 2FA, LDAP, przełączanie użytkowników](/administrator-guides/tutorials/)
