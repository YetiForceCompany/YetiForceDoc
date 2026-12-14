---
title: Dostęp do modułów
description: Jak ustawić w YetiForce domyślny poziom dostępu do rekordów innych użytkowników (publiczny lub prywatny) dla każdego modułu i jak dodać zasady udostępniania dla grup, ról i użytkowników.
keywords:
  - Dostęp do modułów
  - zasady udostępniania
  - współdzielone zasady dostępu
  - rekordy prywatne
  - rekordy publiczne
  - uprawnienia do rekordów
  - widoczność rekordów
  - Panel konfiguracyjny
  - YetiForce
tags:
  - Uprawnienia
  - Dostęp do modułów
  - Zasady udostępniania
preview: list.jpg
---

Panel `Dostęp do modułów` w YetiForce określa, co użytkownik może zrobić z rekordami, których nie jest właścicielem. Dla każdego modułu ustawia się domyślny poziom dostępu (od publicznego podglądu do trybu prywatnego), a dodatkowe zasady udostępniania pozwalają otworzyć rekordy wybranych osób, grup lub ról dla innych użytkowników.

Panel znajduje się w `Konfiguracja systemu → Uprawnienia → Dostęp do modułów`.

:::tip Najważniejsze w skrócie

- Ustawienia dotyczą tylko rekordów innych użytkowników. Do własnych rekordów (właściciel, osoba współdzieląca, członek grupy właściciela) użytkownik ma dostęp zawsze.
- `Dostęp do modułów` nie nadaje uprawnień do modułu. Jeśli [profil](/administrator-guides/permissions/profiles/) nie pozwala na edycję lub usuwanie w module, poziom publiczny tego nie zmieni.
- Tryb `Prywatny` ogranicza dostęp do własnych rekordów, rekordów z ról podrzędnych i rekordów objętych zasadami udostępniania.
- Zmiany poziomu dostępu zapisuje przycisk `Akceptuj nowe zasady udostępniania`. Zasady udostępniania zapisują się od razu.

:::

## Poziomy dostępu do modułu

![Panel Dostęp do modułów w YetiForce z poziomami dostępu dla każdego modułu](list.jpg)

Tabela zawiera wszystkie aktywne moduły objęte zasadami dostępu. Dla każdego modułu wybiera się jeden z czterech poziomów:

| Poziom                                          | Rekordy innych użytkowników                                                                                                     |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Publiczny: Podgląd                              | Wszyscy mogą je przeglądać. Edycja jest możliwa tylko na podstawie zasady udostępniania `Odczyt i zapis`. Usuwanie niemożliwe. |
| Publiczny: Podgląd, Tworzenie/Edycja            | Wszyscy mogą je przeglądać i edytować. Usuwanie niemożliwe.                                                                     |
| Publiczny: Podgląd, Tworzenie/Edycja, Usuwanie  | Wszyscy mogą je przeglądać, edytować i usuwać.                                                                                  |
| Prywatny                                        | Dostęp tylko na podstawie hierarchii ról, osób współdzielących, grup i [zasad udostępniania](#zasady-udostępniania).           |

W standardowej instalacji większość modułów ma poziom `Publiczny: Podgląd, Tworzenie/Edycja, Usuwanie`, a moduły zawierające dane osobiste, np. `Kalendarz`, `Historia maili`, `Wydarzenia` i `Raportowanie`, mają poziom `Prywatny`.

W trybie `Prywatny` użytkownik ma dostęp do rekordu innej osoby, gdy:

- jest użytkownikiem z roli nadrzędnej względem właściciela (patrz [Role](/administrator-guides/permissions/roles/)),
- jest wpisany w polu `Osoby współdzielące` rekordu lub należy do [grupy](/administrator-guides/permissions/groups/), która jest właścicielem albo osobą współdzielącą,
- obejmuje go zasada udostępniania zdefiniowana dla modułu,
- ma dostęp do rekordu nadrzędnego, a rola pozwala na dostęp do rekordów powiązanych.

:::note

Uprawnienia `Wyświetl wszystko` i `Edytuj wszystko` z panelu [Dostęp specjalny](/administrator-guides/permissions/global-permission/) mają pierwszeństwo przed ustawieniami tego panelu. Użytkownik z takim uprawnieniem widzi lub edytuje wszystkie rekordy, także w modułach prywatnych.

:::

### Jak zmienić poziom dostępu

1. Przejdź do `Konfiguracja systemu → Uprawnienia → Dostęp do modułów`.
2. W wierszu modułu zaznacz wybrany poziom. Można zmienić kilka modułów jednocześnie.
3. Kliknij `Akceptuj nowe zasady udostępniania` (przycisk pojawia się w prawym górnym rogu i na dole strony po pierwszej zmianie).

Po zapisaniu system przelicza uprawnienia wszystkich aktywnych użytkowników. Przy dużej liczbie użytkowników może to potrwać dłuższą chwilę. Zmiana na poziom `Prywatny` lub z poziomu `Prywatny` dodatkowo oznacza moduł do aktualizacji uprawnień do rekordów, którą wykonuje harmonogram zadań (cron) – do tego czasu część list może pokazywać stary zakres rekordów.

:::warning

Ustawienie modułu `Kontrahenci i Kontakty` na `Prywatny` automatycznie ustawia na `Prywatny` moduł `Zgłoszenia`. System wyświetla wtedy komunikat o zależnych uprawnieniach. Zgłoszenia są powiązane z kontrahentami, dlatego nie mogą być bardziej dostępne niż kontrahenci.

:::

## Zasady udostępniania

Zasady udostępniania (współdzielone zasady dostępu) rozszerzają poziom dostępu modułu. Zasada mówi: rekordy należące do wskazanego użytkownika, grupy lub roli mają być dostępne dla innego użytkownika, grupy lub roli – tylko do odczytu albo do odczytu i zapisu.

Zasady mają znaczenie, gdy moduł ma poziom:

- `Prywatny` – zasada `Odczyt` daje podgląd, a zasada `Odczyt i zapis` podgląd i edycję,
- `Publiczny: Podgląd` – zasada `Odczyt i zapis` daje dodatkowo edycję (podgląd mają już wszyscy).

Przy pozostałych poziomach publicznych zasady nic nie zmieniają. Zasada nigdy nie daje prawa do usuwania rekordów.

![Rozwinięta lista współdzielonych zasad dostępu dla modułu Leady](rules.jpg)

Aby zobaczyć zasady modułu, kliknij przycisk ze strzałką w kolumnie `Więcej`. Pod wierszem modułu pojawia się sekcja `Współdzielone zasady dostępu do <moduł>` z przyciskiem `Dodaj` i listą zasad (numer zasady, źródło rekordów, odbiorca, uprawnienia). Każdą zasadę można edytować (ikona ołówka) lub usunąć (ikona kosza).

### Jak dodać zasadę udostępniania

![Okno dodawania zasady udostępniania: Leady działu marketingu dostępne do odczytu dla działu sprzedaży](rule-add.jpg)

1. Kliknij przycisk ze strzałką w kolumnie `Więcej` przy wybranym module.
2. Kliknij `Dodaj`.
3. W polu `<moduł> z` (np. `Leady z`) wskaż, czyje rekordy mają być udostępnione.
4. W polu `Dział uprawniony (Będzie mieć dostęp)` wskaż, kto uzyska dostęp.
5. W sekcji `Z uprawnieniami` wybierz `Odczyt` lub `Odczyt i zapis`.
6. Kliknij `Zapisz`.

Zapisanie, edycja i usunięcie zasady od razu przelicza uprawnienia użytkowników, a uprawnienia do rekordów modułu aktualizuje harmonogram zadań (cron). Nie trzeba klikać `Akceptuj nowe zasady udostępniania`.

Oba pola wyboru zawierają te same typy uczestników:

| Typ            | Znaczenie                                                               |
| -------------- | ----------------------------------------------------------------------- |
| Grupy          | Członkowie wybranej [grupy](/administrator-guides/permissions/groups/). |
| Role           | Użytkownicy z wybraną rolą (bez ról podrzędnych).                       |
| Role i podrole | Użytkownicy z wybraną rolą i wszystkimi rolami jej podrzędnymi.         |
| Użytkownicy    | Wybrany użytkownik.                                                     |

## Przykład konfiguracji

Cel: leady są poufne, ale dział sprzedaży ma widzieć leady pozyskane przez dział marketingu.

1. Ustaw moduł `Leady` na `Prywatny` i kliknij `Akceptuj nowe zasady udostępniania`.
2. Rozwiń zasady modułu `Leady` i kliknij `Dodaj`.
3. Ustaw `Leady z`: `Role i podrole` → `Dział marketingu`.
4. Ustaw `Dział uprawniony (Będzie mieć dostęp)`: `Role i podrole` → `Dział sprzedaży`.
5. Wybierz `Odczyt` i kliknij `Zapisz`.

Efekt: każdy pracownik widzi własne leady, kierownicy widzą leady ról podrzędnych, a dział sprzedaży może dodatkowo przeglądać (bez edycji) leady działu marketingu.

## Konfiguracja zaawansowana

Działanie panelu kontroluje parametr `PERMITTED_BY_SHARING` w pliku `config/Security.php` (domyślnie `true`). Po jego wyłączeniu poziomy dostępu i zasady udostępniania przestają być brane pod uwagę przy sprawdzaniu uprawnień do rekordów.

Pliki uprawnień wszystkich użytkowników można odświeżyć ręcznie z wiersza poleceń: [Aktualizacja uprawnień użytkowników](/developer-guides/cli/System#aktualizacja-uprawnień-użytkowników).

## Najczęściej zadawane pytania

<details>
<summary>Czym różni się Dostęp do modułów od profilu?</summary>

[Profil](/administrator-guides/permissions/profiles/) określa, czy użytkownik w ogóle może korzystać z modułu i wykonywać w nim akcje (podgląd, tworzenie, edycja, usuwanie). `Dostęp do modułów` określa, czy te akcje może wykonywać na rekordach innych użytkowników. Ostatecznie obowiązuje węższe z obu ustawień.

</details>

<details>
<summary>Dlaczego użytkownik nie widzi rekordów innych osób?</summary>

Moduł ma prawdopodobnie poziom `Prywatny`. Dodaj zasadę udostępniania, umieść role w odpowiedniej hierarchii lub dodaj użytkownika jako osobę współdzielącą rekord. Sprawdź też, czy po zmianie poziomu kliknięto `Akceptuj nowe zasady udostępniania`.

</details>

<details>
<summary>Dlaczego użytkownik widzi rekordy innych osób mimo trybu prywatnego?</summary>

Najczęstsze przyczyny: uprawnienie `Wyświetl wszystko` lub `Edytuj wszystko` w panelu [Dostęp specjalny](/administrator-guides/permissions/global-permission/), rola nadrzędna względem właściciela rekordu, członkostwo w grupie będącej właścicielem, wpis w polu `Osoby współdzielące` albo zasada udostępniania.

</details>

<details>
<summary>Jak pozwolić na edycję, ale zablokować usuwanie cudzych rekordów?</summary>

Ustaw poziom `Publiczny: Podgląd, Tworzenie/Edycja`. Usuwanie pozostanie możliwe tylko dla własnych rekordów (o ile pozwala na to profil).

</details>

<details>
<summary>Dlaczego nie mogę ustawić modułu Zgłoszenia jako publiczny?</summary>

Gdy moduł `Kontrahenci i Kontakty` ma poziom `Prywatny`, moduł `Zgłoszenia` również musi być prywatny. Najpierw zmień poziom kontrahentów.

</details>

## Powiązane tematy

- [Role](/administrator-guides/permissions/roles/)
- [Profile](/administrator-guides/permissions/profiles/)
- [Grupy](/administrator-guides/permissions/groups/)
- [Dostęp specjalny](/administrator-guides/permissions/global-permission/)
- [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/)
- [Przydział osób współdzielących](/administrator-guides/permissions/record-allocation-owner/)
