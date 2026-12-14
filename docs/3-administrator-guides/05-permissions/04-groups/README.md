---
title: Grupy
description: Jak tworzyć, edytować i usuwać grupy użytkowników w YetiForce. Grupa jako właściciel rekordu lub osoba współdzieląca, członkowie (użytkownicy, grupy, role, role i role podrzędne), lider grupy, moduły i przeniesienie rekordów przy usuwaniu.
keywords:
  - Grupy
  - grupy użytkowników
  - zespoły
  - członkowie grupy
  - lider grupy
  - uprawnienia do rekordów
  - właściciel rekordu
  - osoby współdzielące
  - role i role podrzędne
  - Panel konfiguracyjny
  - YetiForce
tags:
  - Grupy
  - Uprawnienia
preview: groups-list.jpg
---

Moduł `Grupy` w YetiForce pozwala łączyć użytkowników w zespoły (np. dział sprzedaży, zespół wsparcia) i przydzielać rekordy całemu zespołowi zamiast jednej osobie. Grupę można wskazać jako właściciela rekordu (pole `Przypisany do`) lub dodać ją do pola `Osoby współdzielące` – wtedy dostęp do rekordu otrzymują wszyscy członkowie grupy.

Moduł znajduje się w `Konfiguracja systemu → Uprawnienia → Grupy`.

:::tip Najważniejsze w skrócie

- Grupa = zespół użytkowników, któremu można przydzielić rekord jako właścicielowi lub osobie współdzielącej.
- Członkami grupy mogą być: użytkownicy, inne grupy, role oraz role wraz z rolami podrzędnymi.
- Członkostwo przez rolę jest dynamiczne – nowy użytkownik z tą rolą automatycznie staje się członkiem grupy.
- Grupa jest dostępna do wyboru tylko w modułach wskazanych w polu `Moduły`.
- Usunięcie grupy wymaga wskazania użytkownika lub grupy, na którą zostaną przeniesione jej rekordy.

:::

## Lista grup

![Lista grup w YetiForce z filtrami kolumn oraz przyciskami edycji i usuwania](groups-list.jpg)

Lista prezentuje wszystkie grupy w systemie wraz z kolumnami `Nazwa`, `Opis`, `Lider grupy`, `Moduły` i `Członkowie grupy`. Pola pod nagłówkami kolumn służą do filtrowania listy, a pole `Pokaż … pozycji` określa liczbę wierszy na stronie.

Dostępne akcje:

- **Dodaj rekord** – otwiera formularz nowej grupy,
- **kliknięcie wiersza** – otwiera podgląd grupy,
- **Edytuj** (ikona ołówka) – otwiera formularz edycji grupy,
- **Usuń** (ikona kosza) – usuwa grupę (patrz [Usuwanie grupy](#usuwanie-grupy)).

## Jak dodać nową grupę

![Formularz tworzenia nowej grupy w YetiForce z wybranymi modułami i członkami](groups-add.jpg)

1. Przejdź do `Konfiguracja systemu → Uprawnienia → Grupy`.
2. Kliknij `Dodaj rekord`.
3. Wpisz `Nazwę` grupy i opcjonalnie `Opis`.
4. Opcjonalnie wybierz `Lidera grupy`.
5. W polu `Moduły` wybierz moduły, w których grupa ma być dostępna do przydziału rekordów.
6. W polu `Członkowie grupy` dodaj użytkowników, grupy lub role.
7. Kliknij `Zapisz`.

Edycja istniejącej grupy odbywa się w tym samym formularzu – kliknij ikonę ołówka na liście lub przycisk `Edytuj` w podglądzie grupy.

### Pola formularza grupy

| Pole             | Opis                                                                                                                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nazwa            | Nazwa grupy wyświetlana m.in. w polach `Przypisany do` i `Osoby współdzielące` (pole wymagane, maks. 100 znaków).                                                                                    |
| Opis             | Dodatkowa informacja o przeznaczeniu grupy, widoczna na liście grup.                                                                                                                                 |
| Lider grupy      | Użytkownik lub grupa pełniąca funkcję lidera zespołu (pole opcjonalne).                                                                                                                              |
| Moduły           | Moduły, w których grupę można wybrać jako właściciela rekordu lub osobę współdzielącą (pole wymagane). Przyciski `Zaznacz wszystko` i `Odznacz wszystko` zaznaczają lub czyszczą całą listę modułów. |
| Członkowie grupy | Użytkownicy, grupy i role należące do grupy (pole wymagane). Typy członków opisano poniżej.                                                                                                          |

### Typy członków grupy

Członków wybiera się z jednej listy, a każdy typ ma własny kolor:

| Typ                   | Kolor     | Kto należy do grupy                                                                               |
| --------------------- | --------- | ------------------------------------------------------------------------------------------------- |
| Użytkownicy           | czerwony  | Wskazani użytkownicy.                                                                             |
| Grupy                 | niebieski | Wszyscy członkowie wskazanej grupy (grupy można zagnieżdżać).                                     |
| Role                  | żółty     | Wszyscy użytkownicy z wybraną [rolą](/administrator-guides/permissions/roles/).                   |
| Role i role podrzędne | zielony   | Wszyscy użytkownicy z wybraną rolą oraz ze wszystkich ról znajdujących się pod nią w drzewie ról. |

:::tip

Dodawaj do grup role zamiast pojedynczych użytkowników. Gdy w firmie pojawi się nowy pracownik, wystarczy nadać mu odpowiednią rolę – członkostwo w grupach zostanie przyznane automatycznie.

:::

## Podgląd grupy

![Podgląd grupy w YetiForce z listą członków podzieloną na użytkowników, role oraz role i role podrzędne](groups-detail.jpg)

Podgląd prezentuje dane grupy oraz jej członków pogrupowanych według typu. Nazwy użytkowników i ról są linkami do ich kart. Przycisk `Edytuj` w prawym górnym rogu otwiera formularz edycji.

## Jak działają uprawnienia grupy

- **Właściciel rekordu** – gdy grupa jest wybrana w polu `Przypisany do`, rekord widzą i mogą obsługiwać wszyscy członkowie grupy (w zakresie uprawnień z ich [profili](/administrator-guides/permissions/profiles/)).
- **Osoby współdzielące** – dodanie grupy do pola `Osoby współdzielące` daje dostęp do rekordu wszystkim jej członkom bez zmiany właściciela.
- **Dostępność w polach** – grupa pojawia się do wyboru tylko w modułach zaznaczonych w polu `Moduły`. Zakres grup dostępnych dla użytkownika zależy też od ustawień jego roli (`Może przydzielać rekordy do`, `Osoby współdzielące`) oraz konfiguracji [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/) i [Przydział osób współdzielących](/administrator-guides/permissions/record-allocation-owner/).
- **Reguły udostępniania** – grupy można wykorzystać w regułach w module [Dostęp do modułów](/administrator-guides/permissions/sharing-access/).

:::note

Grupa nie nadaje uprawnień do modułów, pól ani akcji – za to odpowiadają [profile](/administrator-guides/permissions/profiles/) przypisane do roli użytkownika. Grupa decyduje wyłącznie o dostępie do konkretnych rekordów.

:::

## Usuwanie grupy

![Okno usuwania grupy z wyborem nowego właściciela rekordów](groups-delete.jpg)

1. Na liście grup kliknij ikonę kosza `Usuń` przy wybranej grupie.
2. W polu `Przenieść właściciela na` wybierz użytkownika lub inną grupę, która przejmie rekordy usuwanej grupy.
3. Kliknij `Zapisz`.

:::warning

Operacji nie można cofnąć. Wszystkie rekordy, których właścicielem była usuwana grupa, zostaną przypisane do wskazanego użytkownika lub grupy.

:::

## Przykłady zastosowania

| Grupa               | Członkowie                              | Zastosowanie                                                                                   |
| ------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Zespół sprzedaży    | Rola `Dział sprzedaży` i role podrzędne | Przydział leadów i zapytań ofertowych całemu zespołowi, z którego handlowcy sami je przejmują. |
| Zespół wsparcia     | Rola `Helpdesk`                         | Właściciel nowych zgłoszeń z portalu lub poczty, dopóki nie zajmie się nimi konkretna osoba.   |
| Projekt wdrożeniowy | Wybrani użytkownicy z różnych działów   | Osoba współdzieląca w rekordach projektu – dostęp dla zespołu bez zmiany struktury ról.        |

## Najczęstsze pytania

<details>
<summary>Dlaczego grupa nie pojawia się w polu „Przypisany do”?</summary>

Sprawdź, czy moduł, w którym tworzysz rekord, jest zaznaczony w polu `Moduły` grupy. Następnie sprawdź ustawienie `Może przydzielać rekordy do` w roli użytkownika oraz konfigurację [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/).

</details>

<details>
<summary>Czym różni się „Role” od „Role i role podrzędne”?</summary>

`Role` obejmuje tylko użytkowników z wybraną rolą. `Role i role podrzędne` obejmuje dodatkowo użytkowników ze wszystkich ról znajdujących się pod nią w [drzewie ról](/administrator-guides/permissions/roles/).

</details>

<details>
<summary>Czy grupa może należeć do innej grupy?</summary>

Tak. Wybierz istniejącą grupę w polu `Członkowie grupy` (kolor niebieski) – jej członkowie staną się członkami grupy nadrzędnej.

</details>

<details>
<summary>Co dzieje się z rekordami po usunięciu grupy?</summary>

Rekordy, których właścicielem była grupa, zostają przeniesione na użytkownika lub grupę wskazaną w polu `Przenieść właściciela na`.

</details>

## Powiązane tematy

- [Użytkownicy](/administrator-guides/permissions/users/)
- [Role](/administrator-guides/permissions/roles/)
- [Profile](/administrator-guides/permissions/profiles/)
- [Dostęp do modułów](/administrator-guides/permissions/sharing-access/)
- [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/)
- [Przydział osób współdzielących](/administrator-guides/permissions/record-allocation-owner/)
- [Automatyczny przydział rekordów](/administrator-guides/permissions/auto-assign-records/)
