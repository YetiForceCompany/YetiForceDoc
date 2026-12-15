---
title: Kopie zapasowe w chmurze YetiForce
description: 'Jak YetiForce wykonuje kopie zapasowe w chmurze: zawartość, szyfrowanie AES-256, retencja, monitoring, wysyłka na NAS/SFTP klienta, odtwarzanie lokalne i eksport danych do CSV/XLSX.'
keywords:
  - kopia zapasowa w chmurze
  - backup chmura YetiForce
  - backup na NAS
  - SFTP
  - rsync
  - szyfrowanie AES-256
  - retencja kopii
  - odtwarzanie systemu
  - ciągłość działania
  - eksport CSV XLSX
  - YetiForce
tags:
  - kopia zapasowa
  - Narzędzia systemowe
  - ciągłość działania
---

Ten artykuł opisuje, jak działają **kopie zapasowe instancji YetiForce w chmurze YetiForce** oraz jak klient może otrzymywać kopie na własną infrastrukturę (NAS, serwer SFTP), odtworzyć system lokalnie i zachować dostęp do kluczowych danych, gdy chmura jest niedostępna. Przeglądanie i pobieranie kopii z poziomu aplikacji opisuje artykuł [Manager backupów](/administrator-guides/system-tools/backup-manager).

## Najważniejsze informacje

- Kopia wykonywana jest **codziennie w nocy**, bez wpływu na pracę użytkowników.
- Kopia składa się z trzech osobnych archiwów: **bazy danych**, **plików aplikacji** i **storage** (załączniki i dokumenty).
- Archiwa są w formacie **7z**, szyfrowane **AES-256** wraz z nazwami plików. Hasło jest unikalne dla każdej instancji.
- Wynik każdej kopii jest **monitorowany** przez zespół YetiForce.
- Kopie można **wysyłać na własny NAS lub serwer SFTP** (rsync przez SSH).
- System można **odtworzyć lokalnie**, bez internetu i bez udziału YetiForce. Obowiązuje [licencja YetiForce](https://yetiforce.com/en/license.html).

## Co zawiera kopia zapasowa

| Archiwum | Zawartość | Przykładowa nazwa |
| --- | --- | --- |
| Baza danych | Pełny zrzut SQL wraz z procedurami, wyzwalaczami i zdarzeniami | `baza_2026-12-15_03-06.sql.7z` |
| Pliki aplikacji | Katalog aplikacji z konfiguracją i dostosowaniami, bez pamięci podręcznej (cache) | `uzytkownik_html_2026-12-15_03-06.7z` |
| Storage | Załączniki, dokumenty i pliki użytkowników | `uzytkownik_storage_2026-12-15_03-06.7z` |

Data i godzina w nazwie pliku wskazują moment wykonania kopii. Pliki można przeglądać i pobierać w panelu [Manager backupów](/administrator-guides/system-tools/backup-manager).

## Jak duża jest kopia

Rozmiar zależy od ilości danych. W typowej instancji produkcyjnej:

- baza danych zajmuje kilka MB po kompresji,
- pliki aplikacji to kilkadziesiąt MB,
- **storage stanowi zdecydowaną większość rozmiaru** – od kilkuset MB do kilku GB i więcej.

Przy planowaniu miejsca na własnym nośniku weź pod uwagę liczbę przechowywanych kopii. Rozmiar jednej kopii dla Twojej instancji poznasz w panelu Manager backupów.

## Szyfrowanie i hasło do kopii

Każde archiwum jest zaszyfrowane algorytmem **AES-256**, a szyfrowane są także nazwy plików wewnątrz archiwum. Bez hasła nie da się odczytać zawartości kopii.

Hasło nie jest wysyłane automatycznie. Wydajemy je **na prośbę klienta, z autoryzowanego adresu e-mail**. Dzięki temu klient może otworzyć kopię samodzielnie, bez udziału YetiForce.

## Retencja kopii

Skrypt kopii przechowuje na serwerze ograniczoną liczbę najnowszych archiwów. Domyślnie są to **3 kopie bazy danych, 3 kopie plików aplikacji i 2 kopie storage**. Starsze archiwa są usuwane **dopiero po poprawnym wykonaniu nowej kopii**. Gdy kopia zakończy się błędem, rotacja jest pomijana i istniejące kopie pozostają nienaruszone.

Niezależnie od kopii przechowywanych na serwerze, wszystkie kopie są wysyłane do **dwóch niezależnych centrów danych**. Liczba i okres przechowywania kopii w tych lokalizacjach zależą od wewnętrznych polityk bezpieczeństwa YetiForce.

## Monitoring kopii zapasowych

Wszystkie usługi chmury YetiForce są stale monitorowane. Wynik każdej kopii jest zapisywany, a brak kopii lub błąd wykrywa system monitoringu. W razie problemu zespół YetiForce usuwa przyczynę i, jeśli to potrzebne, uruchamia kopię lub wysyłkę danych ręcznie. Klienci są informowani o problemach krytycznych.

## Wysyłka kopii na własny NAS lub serwer SFTP

Kopie zapasowe można automatycznie przesyłać do infrastruktury klienta. Zalecanym rozwiązaniem jest **rsync przez SSH (SFTP)** – transfer jest szyfrowany, uwierzytelnianie odbywa się kluczem, a protokół obsługuje praktycznie każdy NAS (Synology, QNAP, TrueNAS i inne).

### Wymagania po stronie klienta

1. NAS lub serwer z włączonym SSH/SFTP (lub rsync), dostępny z internetu albo przez VPN.
2. Dedykowany użytkownik z dostępem tylko do jednego katalogu kopii.
3. Zezwolenie w zaporze sieciowej dla adresu IP serwera YetiForce.
4. Wystarczająca ilość wolnego miejsca na dysku.

YetiForce przekazuje klientowi klucz publiczny SSH oraz adres IP serwera. Hasła nie są wymieniane.

### Dodatkowe zabezpieczenie

Aby chronić kopie przed ransomware i przypadkowym usunięciem:

- włącz **migawki (snapshoty)** na NAS,
- albo skonfiguruj tryb **pobierania (pull)** – NAS sam pobiera pliki z serwera YetiForce, a serwer YetiForce nie ma uprawnień do zapisu ani usuwania danych po stronie klienta.

Storage jest największym archiwum, dlatego można wysyłać go rzadziej (np. raz w tygodniu), a bazę danych i pliki aplikacji – codziennie.

Aby uruchomić wysyłkę, skontaktuj się z opiekunem lub wsparciem YetiForce.

## Ciągłość działania

### Czy mogę odtworzyć YetiForce lokalnie, bez internetu?

Tak. Do odtworzenia potrzebujesz:

- serwera Linux (zalecany Debian) z serwerem WWW (nginx), PHP w wersji wymaganej przez Twoje wydanie YetiForce oraz MariaDB,
- narzędzia 7-Zip (`7zz`),
- archiwów kopii zapasowej i hasła do nich.

Odtworzenie polega na odszyfrowaniu i rozpakowaniu archiwów plików aplikacji i storage, zaimportowaniu bazy danych oraz skonfigurowaniu serwera WWW. Szczegółową procedurę opisuje artykuł [Migracja lub przywracanie systemu](/developer-guides/environments/system-migration-or-recovery). Odtworzenie nie wymaga połączenia z internetem. Warunki korzystania z oprogramowania opisuje [licencja YetiForce](https://yetiforce.com/en/license.html).

### Czy mogę odczytać dane bez uruchamiania aplikacji?

Tak, w ograniczonym zakresie. Kopia bazy danych jest standardowym zrzutem SQL. Po odszyfrowaniu możesz zaimportować go do samodzielnej bazy MariaDB i odczytać tabele z firmami, osobami kontaktowymi i historią obsługi. Wymaga to wiedzy technicznej, dlatego dla użytkowników biznesowych lepszym rozwiązaniem jest automatyczny eksport do plików CSV/XLSX.

### Czy można skonfigurować codzienny eksport danych do CSV lub XLSX?

Tak. Aplikację można rozszerzyć o dowolny, zautomatyzowany eksport wybranych danych, np. firm, osób kontaktowych, danych kontaktowych oraz historii obsługi lub zgłoszeń. Pliki CSV/XLSX są tworzone codziennie i mogą trafiać na NAS klienta razem z kopią zapasową. Otwierasz je w dowolnym arkuszu kalkulacyjnym, bez uruchamiania YetiForce, bazy danych i bez hasła do archiwum.

Eksport zawiera dane osobowe, dlatego przechowuj go w miejscu z kontrolą dostępu. Zakres modułów i pól ustalamy wspólnie z klientem. Funkcja jest realizowana jako rozszerzenie na zamówienie.

### Jak testować procedurę odtwarzania?

Raz lub dwa razy w roku odtwórz system na osobnym serwerze testowym, korzystając z najnowszej kopii. Sprawdź logowanie, dostęp do załączników oraz kompletność danych. Test potwierdza, że kopia, hasło i procedura działają, zanim będą potrzebne w sytuacji awaryjnej.

### Jakie rozwiązanie zalecamy?

1. Codzienna, szyfrowana kopia pełna wysyłana na własny NAS (rsync przez SSH).
2. Codzienny eksport kluczowych danych klientów do CSV/XLSX – natychmiastowy dostęp tylko do odczytu.
3. Udokumentowana procedura odtwarzania, testowana cyklicznie na osobnym serwerze.

Zestaw ten zapewnia szybki dostęp do najważniejszych danych oraz możliwość pełnego odtworzenia systemu niezależnie od chmury YetiForce.

## FAQ

### Jaki protokół zalecacie do przesyłania kopii na NAS?

Rsync przez SSH (SFTP) z uwierzytelnianiem kluczem. Jest szyfrowany i obsługiwany przez większość urządzeń NAS.

### Czy kopie są szyfrowane?

Tak. Wszystkie archiwa są szyfrowane algorytmem AES-256, łącznie z nazwami plików. Hasło wydajemy na prośbę klienta z autoryzowanego adresu e-mail.

### Jak długo przechowywane są kopie?

Na serwerze domyślnie 3 kopie bazy danych, 3 kopie plików aplikacji i 2 kopie storage. Dłuższą retencję zapewnisz, wysyłając kopie na własny nośnik.

### Skąd będę wiedzieć, że kopia lub transfer się nie powiódł?

Monitorujemy kopie i transfery na bieżąco, naprawiamy błędy i w razie potrzeby uruchamiamy wysyłkę ręcznie. O problemach krytycznych informujemy klienta. Daty najnowszych plików widzisz też w [Managerze backupów](/administrator-guides/system-tools/backup-manager) oraz na własnym NAS.

### Czy YetiForce można uruchomić na własnym serwerze bez pomocy YetiForce?

Tak. Wymagane są serwer Linux ze stosem WWW, kopia zapasowa i hasło do archiwów. Zobacz [Migracja lub przywracanie systemu](/developer-guides/environments/system-migration-or-recovery) i [licencję](https://yetiforce.com/en/license.html).
