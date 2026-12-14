---
title: Role
description: Jak tworzyć, edytować, przenosić i usuwać role w YetiForce. Drzewo ról jako struktura organizacyjna firmy, przypisanie profili, przydział właściciela i osób współdzielących, dostęp do rekordów powiązanych, wyszukiwanie i kalendarz.
keywords:
  - Role
  - drzewo ról
  - struktura organizacyjna
  - hierarchia ról
  - uprawnienia do rekordów
  - profile
  - właściciel rekordu
  - osoby współdzielące
  - rekordy powiązane
  - Panel konfiguracyjny
  - YetiForce
tags:
  - Role
  - Uprawnienia
  - Struktura organizacyjna
preview: role-1.jpg
---

Moduł `Role` w YetiForce służy do odwzorowania struktury organizacyjnej firmy w postaci drzewa (hierarchii). Każdy użytkownik ma przypisaną dokładnie jedną rolę, a rola określa, z jakich [profili](/administrator-guides/permissions/profiles/) dziedziczy uprawnienia oraz komu użytkownik może przydzielać rekordy i do jakich danych powiązanych ma dostęp.

Moduł znajduje się w `Konfiguracja systemu → Uprawnienia → Role`.

:::tip Najważniejsze w skrócie

- Rola = miejsce użytkownika w strukturze firmy. Liczba poziomów drzewa nie jest ograniczona.
- Uprawnienia do modułów, pól i akcji pochodzą z [profili](/administrator-guides/permissions/profiles/) przypisanych do roli. Przy kilku profilach uprawnienia się sumują.
- Rola decyduje, komu można przydzielić rekord (`Może przydzielać rekordy do`) i kogo można dodać jako osobę współdzielącą (`Osoby współdzielące`).
- Użytkownicy z roli nadrzędnej widzą rekordy użytkowników z ról podrzędnych.
- Usunięcie roli wymaga wskazania innej roli, do której zostaną przeniesieni jej użytkownicy.

:::

## Drzewo ról

![Drzewo ról w YetiForce z przyciskami dodawania i usuwania roli](role-1.jpg)

Drzewo prezentuje hierarchię ról, np. na górze `Zarząd`, pod nim działy (sprzedaży, logistyki, wsparcia), a pod każdym działem kolejne stanowiska. Pozycja roli w drzewie ma znaczenie dla uprawnień: użytkownik z rolą nadrzędną ma dostęp do rekordów, których właścicielami są użytkownicy z ról podrzędnych.

:::note

Dostęp przełożonych do rekordów ról podrzędnych zależy od parametru `PERMITTED_BY_ROLES` w pliku `config/Security.php` (domyślnie włączony). Dostęp do rekordów powiązanych kontroluje parametr `PERMITTED_BY_RECORD_HIERARCHY`.

:::

Po najechaniu kursorem na rolę pojawiają się przyciski:

- **Nazwa roli** – kliknięcie otwiera edycję roli,
- **Dodaj rolę** (ikona ⊕) – tworzy nową rolę podrzędną względem wskazanej,
- **Usuń** (ikona kosza) – usuwa rolę (patrz [Usuwanie roli](#usuwanie-roli)).

Element główny `Organizacja` nie podlega edycji ani usunięciu. Można pod nim dodawać role, a przycisk z ikoną obrazka pozwala wgrać logo firmy – szczegóły w artykule [Jak zmienić logo YetiForce na inne?](/administrator-guides/faq/how-to-change-logo/).

### Przenoszenie roli w strukturze

Aby zmienić miejsce roli w hierarchii, chwyć ją myszką i upuść na nowej roli nadrzędnej (przeciągnij i upuść). Rola zostanie przeniesiona razem ze wszystkimi rolami podrzędnymi. Pole `Raportuj do` w formularzu roli jest tylko do odczytu – rolę nadrzędną zmienia się wyłącznie w drzewie.

## Jak dodać nową rolę

![Formularz tworzenia nowej roli w YetiForce](role-add.jpg)

1. Przejdź do `Konfiguracja systemu → Uprawnienia → Role`.
2. Najedź kursorem na rolę, która ma być nadrzędna, i kliknij ikonę ⊕ `Dodaj rolę`.
3. Wpisz `Nazwę` roli.
4. Wybierz co najmniej jeden `Profil`.
5. Ustaw opcje przydziału rekordów, dostępu do rekordów powiązanych, wyszukiwania i kalendarza (opis poniżej).
6. Kliknij `Zapisz`.

Edycja istniejącej roli odbywa się w tym samym formularzu – kliknij nazwę roli w drzewie.

:::tip

Przygotuj profile przed utworzeniem ról, a role przed dodaniem [użytkowników](/administrator-guides/permissions/users/). Rola jest polem wymaganym na koncie użytkownika.

:::

### Pola formularza roli

#### Informacje podstawowe i przydział rekordów

| Pole                                   | Opis                                                                                                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nazwa                                  | Nazwa roli wyświetlana w drzewie i na koncie użytkownika (pole wymagane).                                                                                                    |
| Raportuj do                            | Rola nadrzędna. Pole tylko do odczytu – ustawiane na podstawie miejsca w drzewie.                                                                                            |
| Struktura organizacji                  | Firma z modułu `Struktura organizacji`, do której należy rola. Ma znaczenie, gdy w systemie prowadzonych jest kilka firm lub oddziałów.                                      |
| Może przydzielać rekordy do            | Określa, których użytkowników i grupy można wybrać w polu `Przypisany do` (właściciel rekordu) – globalnie, we wszystkich modułach.                                          |
| Osoby współdzielące                    | Określa, których użytkowników i grupy można wybrać w polu `Osoby współdzielące` – globalnie, we wszystkich modułach.                                                         |
| Profil                                 | Jeden lub więcej [profili](/administrator-guides/permissions/profiles/), z których rola dziedziczy uprawnienia (pole wymagane). Przy kilku profilach uprawnienia się sumują. |
| Czy może zmieniać właściciela rekordu? | Gdy opcja jest wyłączona, użytkownik nie może zmienić właściciela – nowo utworzony rekord zawsze jest przypisany do osoby, która go dodała.                                  |

Dla pól `Może przydzielać rekordy do` oraz `Osoby współdzielące` dostępne są wartości:

| Wartość                                                 | Kogo można wybrać                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wszyscy użytkownicy                                     | Wszystkich aktywnych użytkowników i grupy (wartość domyślna).                                                                                                                                                                                                                                         |
| Użytkownicy posiadający tą samą rolę lub podrzędną rolę | Użytkowników z tej samej roli oraz z ról podrzędnych.                                                                                                                                                                                                                                                 |
| Użytkownicy posiadający podrzędną rolę                  | Wyłącznie użytkowników z ról podrzędnych.                                                                                                                                                                                                                                                             |
| Tylko ja                                                | Wyłącznie zalogowanego użytkownika.                                                                                                                                                                                                                                                                   |
| z panelu - Przydział rekordów                           | Listę definiuje się osobno dla każdego modułu w panelu [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/) lub [Przydział osób współdzielących](/administrator-guides/permissions/record-allocation-owner/). Pozwala na najbardziej elastyczną konfigurację. |

#### Dostęp do rekordów powiązanych

Te ustawienia pozwalają udostępnić dane powiązane z rekordem, do którego użytkownik ma dostęp – nawet jeśli nie ma bezpośrednich uprawnień do rekordów powiązanych. Przykład: handlowiec, który jest właścicielem kontrahenta, może zobaczyć jego kontakty, dokumenty, komentarze czy faktury, choć ich właścicielem jest ktoś inny.

| Pole                                                                                                | Opis                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Czy udostępnić listę do rekordów powiązanych z rekordem do którego mamy dostęp?                     | Czy rekordy powiązane mają być widoczne na listach: `Nieaktywne` (domyślnie) – nie, `Tylko nadrzędny` – uprawnienie wynika tylko z bezpośrednio powiązanego rekordu nadrzędnego, `Zgodnie z hierarchią` – uprawnienie wynika z całej hierarchii powiązań rekordów.                                                                |
| Czy udostępnić podgląd do rekordów powiązanych z rekordem do którego mamy dostęp?                   | Czy można otworzyć szczegóły rekordu powiązanego. Wartości jak wyżej.                                                                                                                                                                                                                                                             |
| Uprawnienia do rekordów powiązanych bazują na                                                       | Na jakiej podstawie sprawdzany jest dostęp do rekordu nadrzędnego (można wybrać kilka): `Właściciel rekordu`, `Osoby współdzielące`, `Wyjątki zasad dostępu` (reguły z panelu [Dostęp do modułów](/administrator-guides/permissions/sharing-access/)), `Dostępu do rekordu` (pełne sprawdzenie uprawnień do rekordu nadrzędnego). |
| Czy włączyć edycję do rekordów powiązanych - z naszym rekordem - których nie jesteśmy właścicielem? | Pozwala edytować rekordy powiązane, do których dostęp wynika z powiązania z innym rekordem, a nie z bezpośrednich uprawnień.                                                                                                                                                                                                      |

#### Wyszukiwanie i kalendarz

| Pole                                                         | Opis                                                                                                                                                                                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Moduły w których można wyszukiwać bez uprawnień              | Moduły, w których wyszukiwarka globalna zwraca również rekordy, do których użytkownik nie ma uprawnień. Przydatne np. aby handlowiec mógł sprawdzić, czy kontrahent już istnieje w bazie, i nie tworzył duplikatów. |
| Czy włączyć możliwość zaawansowanego wyszukiwania?           | Udostępnia wyszukiwanie zaawansowane w wyszukiwarce globalnej.                                                                                                                                                      |
| Czy może przeglądać graficzny kalendarz innych użytkowników? | Zakres użytkowników, których kalendarze można wyświetlić w widoku graficznym kalendarza: `widzę tylko siebie` (domyślnie), `widzę tylko siebie i grupy`, `widzę tych którzy wynikają z listy rekordów które widzę`. |

#### Automatyczny przydział rekordów

Opcja `Automatyczny przydział rekordów` pozwala uwzględniać użytkowników tej roli w mechanizmie [automatycznego przydziału rekordów](/administrator-guides/permissions/auto-assign-records/), który równomiernie rozdziela rekordy (np. leady lub szanse sprzedaży) między pracowników.

## Usuwanie roli

![Okno usuwania roli z wyborem roli docelowej dla użytkowników](role-delete.jpg)

1. Najedź kursorem na rolę w drzewie i kliknij ikonę kosza `Usuń`.
2. W polu `Do innej roli` wybierz rolę, do której zostaną przeniesieni użytkownicy z usuwanej roli.
3. Kliknij `Zapisz`.

:::warning

Operacji nie można cofnąć. Przed usunięciem sprawdź, którzy użytkownicy mają przypisaną rolę, i upewnij się, że rola docelowa nadaje im właściwe uprawnienia.

:::

## Przykładowa struktura ról

| Poziom | Rola                    | Typowa konfiguracja                                                                                                     |
| ------ | ----------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1      | Zarząd                  | Widzi rekordy wszystkich ról podrzędnych, może przydzielać rekordy wszystkim użytkownikom.                              |
| 2      | Dział sprzedaży         | Kierownik działu – przydziela rekordy użytkownikom z tej samej lub podrzędnej roli.                                     |
| 3      | Przedstawiciel handlowy | Pracuje na własnych rekordach, przydziela rekordy `Tylko ja`, ma dostęp do rekordów powiązanych `Zgodnie z hierarchią`. |

:::tip

Nazwy ról są tłumaczone, jeśli w plikach językowych istnieje odpowiednie tłumaczenie. Dlatego w formularzu edycji może być widoczna nazwa oryginalna (np. `Sales Department`), a w drzewie jej tłumaczenie (`Dział sprzedaży`).

:::

## Najczęściej zadawane pytania

<details>
<summary>Czym różni się rola od profilu?</summary>

Rola określa miejsce użytkownika w strukturze firmy, a przez to dostęp do rekordów innych osób (hierarchia), przydział rekordów oraz dostęp do danych powiązanych. [Profil](/administrator-guides/permissions/profiles/) określa, do których modułów, pól, akcji i narzędzi użytkownik ma dostęp. Rola łączy użytkownika z profilami.

</details>

<details>
<summary>Czy użytkownik może mieć kilka ról?</summary>

Nie. Użytkownik ma zawsze jedną rolę. Aby połączyć uprawnienia z kilku obszarów, przypisz do roli kilka profili (uprawnienia się sumują) lub dodaj użytkownika do [grup](/administrator-guides/permissions/groups/).

</details>

<details>
<summary>Jak sprawić, by kierownik widział rekordy swoich pracowników?</summary>

Umieść role pracowników w drzewie pod rolą kierownika. Użytkownik z rolą nadrzędną ma dostęp do rekordów, których właścicielami są użytkownicy z ról podrzędnych.

</details>

<details>
<summary>Jak ograniczyć listę użytkowników w polu „Przypisany do”?</summary>

W roli zmień pole `Może przydzielać rekordy do`, np. na `Użytkownicy posiadający tą samą rolę lub podrzędną rolę`. Jeśli żadna z wartości nie wystarcza, wybierz `z panelu - Przydział rekordów` i skonfiguruj listę dla każdego modułu w panelu [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/).

</details>

<details>
<summary>Jak zablokować zmianę właściciela rekordu?</summary>

Wyłącz w roli opcję `Czy może zmieniać właściciela rekordu?`. Użytkownicy z tą rolą nie będą mogli zmienić właściciela – rekord zostanie przypisany do osoby, która go utworzyła.

</details>

<details>
<summary>Jak zmienić rolę nadrzędną?</summary>

Przeciągnij rolę w drzewie i upuść ją na nowej roli nadrzędnej. Pole `Raportuj do` w formularzu jest tylko do odczytu.

</details>

## Powiązane tematy

- [Użytkownicy](/administrator-guides/permissions/users/)
- [Profile](/administrator-guides/permissions/profiles/)
- [Grupy](/administrator-guides/permissions/groups/)
- [Dostęp do modułów](/administrator-guides/permissions/sharing-access/)
- [Przydział właściciela rekordu](/administrator-guides/permissions/record-allocation-shared/)
- [Przydział osób współdzielących](/administrator-guides/permissions/record-allocation-owner/)
- [Automatyczny przydział rekordów](/administrator-guides/permissions/auto-assign-records/)
