---
title: Manager backupów
description: 'Manager backupów w YetiForce: konfiguracja BACKUP_PATH i EXT_TO_SHOW, przeglądanie katalogów i pobieranie kopii zapasowych bazy danych, plików i storage z panelu administratora.'
keywords:
  - Manager backupów
  - Backup Manager
  - kopia zapasowa
  - backup
  - pobieranie kopii zapasowej
  - BACKUP_PATH
  - EXT_TO_SHOW
  - Narzędzia systemowe
  - YetiForce
tags:
  - kopia zapasowa
  - Narzędzia systemowe
preview: backup-manager-2.jpg
---

**Manager backupów** to panel administratora YetiForce, który pozwala przeglądać katalog z kopiami zapasowymi i pobierać pliki kopii bezpośrednio z przeglądarki, bez dostępu do serwera przez SSH lub FTP.

Krótko: Manager backupów **nie tworzy kopii zapasowych**. Wyświetla jedynie archiwa zapisane w katalogu wskazanym w parametrze `BACKUP_PATH` pliku `config/Components/Backup.php`. Kopie muszą być wykonywane osobno, na przykład skryptem uruchamianym z CRON-a, zgodnie z artykułem [Jak wykonać kopię zapasową aplikacji YetiForce](/developer-guides/environments/backup-yetiforce-app).

## Gdzie znaleźć Manager backupów

Panel jest dostępny w menu:

**Konfiguracja systemu → Narzędzia systemowe → Manager backupów**

Adres panelu: `index.php?module=Backup&parent=Settings&view=Index`

Dostęp do panelu mają wyłącznie użytkownicy z uprawnieniami administratora.

![Manager backupów - lista katalogów z kopiami zapasowymi](backup-manager-1.jpg)

## Jak włączyć Manager backupów

Domyślnie parametr `BACKUP_PATH` jest pusty i panel jest wyłączony.

### Komunikat „Manager backupów jest wyłączony”

Komunikat oznacza brak konfiguracji – parametr `BACKUP_PATH` w pliku `config/Components/Backup.php` jest pusty. Aby go usunąć, skonfiguruj ścieżkę do katalogu kopii zgodnie z poniższymi krokami.

![Manager backupów - komunikat o wyłączonym panelu przy braku konfiguracji BACKUP_PATH](backup-manager-disabled.jpg)

Aby włączyć panel:

1. Przygotuj na serwerze katalog, do którego Twój mechanizm kopii zapasowych zapisuje archiwa, np. `/home/backup/yetiforce`.
2. Nadaj użytkownikowi serwera WWW (np. `www-data`) prawo odczytu do tego katalogu i znajdujących się w nim plików.
3. Ustaw ścieżkę bezwzględną do katalogu w pliku [config/Components/Backup.php](https://doc.yetiforce.com/code/classes/Config-Components-Backup.html).
4. Odśwież panel **Manager backupów**.

```php
/** Backup catalog path. */
public static $BACKUP_PATH = '/home/backup/yetiforce';

/** Allowed extensions to show on the list. */
public static $EXT_TO_SHOW = ['7z', 'bz2', 'gz', 'rar', 'tar', 'tar.bz2', 'tar.gz', 'tar.lzma', 'tbz2', 'tgz', 'zip', 'zipx'];
```

### Parametry konfiguracyjne

| Parametr      | Wartość domyślna                                                                                         | Opis                                                                                                                                   |
| ------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `BACKUP_PATH` | `''` (pusty)                                                                                             | Ścieżka bezwzględna do głównego katalogu z kopiami zapasowymi. Pusta wartość wyłącza panel.                                           |
| `EXT_TO_SHOW` | `['7z', 'bz2', 'gz', 'rar', 'tar', 'tar.bz2', 'tar.gz', 'tar.lzma', 'tbz2', 'tgz', 'zip', 'zipx']` | Lista rozszerzeń plików wyświetlanych na liście i dostępnych do pobrania. Pliki z innymi rozszerzeniami (np. `.sql`, `.log`) są ukrywane. |

:::warning

Jeżeli katalog wskazany w `BACKUP_PATH` nie istnieje, nie jest katalogiem lub nie można go odczytać, panel wyświetli komunikat o braku dostępu do katalogu kopii zapasowych. Sprawdź wtedy poprawność ścieżki, uprawnienia użytkownika serwera WWW oraz ewentualne ograniczenia `open_basedir` w konfiguracji PHP.

:::

## Jak przeglądać kopie zapasowe

Panel **Lista kopii zapasowych** składa się z dwóch części:

- **lista katalogów** – podkatalogi znajdujące się w bieżącym katalogu; kliknięcie nazwy otwiera katalog, a pozycja **[..]** przenosi poziom wyżej,
- **tabela plików** – pliki kopii zapasowych znajdujące się w bieżącym katalogu.

Tabela plików zawiera kolumny:

- **Nazwa pliku** – nazwa archiwum,
- **Data modyfikacji** – data i godzina ostatniej modyfikacji pliku, czyli w praktyce moment zakończenia zapisu kopii,
- **Rozmiar** – rozmiar pliku,
- **Pobierz** – przycisk pobierania pliku.

Tabelę można sortować po każdej kolumnie, filtrować polem **Szukaj** oraz ustawić liczbę pozycji na stronie (**Pokaż** 10, 25, 50 lub 100).

![Manager backupów - kopie zapasowe bazy danych w katalogu db](backup-manager-2.jpg)

Struktura podkatalogów zależy wyłącznie od Twojego skryptu kopii zapasowych. Zalecamy rozdzielenie kopii na osobne katalogi, tak jak na powyższym przykładzie:

- `db` – zrzuty bazy danych, np. `demo_2026-12-15_00-24.sql.7z`,
- `files` – kopie plików aplikacji, np. `demo_html_2026-12-15_00-24.7z`,
- `storage` – kopie katalogu `storage` z plikami użytkowników, np. `demo_storage_2026-12-15_00-24.7z`.

Data i godzina w nazwie pliku ułatwiają odnalezienie właściwej kopii, a porównanie rozmiarów kolejnych archiwów pozwala szybko wychwycić kopię niepełną lub uszkodzoną (np. wyraźnie mniejszą od poprzednich).

![Manager backupów - kopie zapasowe plików aplikacji w katalogu files](backup-manager-3.jpg)

### Które pliki i katalogi są widoczne

Panel wyświetla tylko elementy, które spełniają wszystkie warunki:

- plik ma rozszerzenie z listy `EXT_TO_SHOW`,
- plik lub katalog jest możliwy do odczytu przez użytkownika serwera WWW,
- nazwa pliku lub katalogu nie zawiera niedozwolonych znaków.

Jeżeli spodziewany plik nie pojawia się na liście, w pierwszej kolejności sprawdź jego rozszerzenie i uprawnienia.

## Jak pobrać kopię zapasową

Kliknij przycisk <kbd>Pobierz</kbd> przy wybranym pliku. Plik zostanie pobrany w oryginalnej postaci, bez dodatkowej kompresji ani modyfikacji. Pobieranie dużych archiwów może trwać długo – zależy od rozmiaru pliku i przepustowości łącza między serwerem a Twoim komputerem.

:::tip

Pobraną kopię wykorzystaj do testowego odtworzenia systemu na osobnym środowisku. Procedura jest opisana w artykule [Migracja lub przywracanie systemu](/developer-guides/environments/system-migration-or-recovery).

:::

:::info

Korzystasz z chmury YetiForce? Zasady wykonywania kopii, szyfrowania, retencji, wysyłki na własny NAS i odtwarzania lokalnego opisuje artykuł [Kopie zapasowe w chmurze YetiForce](/administrator-guides/system-tools/backup).

:::

## Bezpieczeństwo

Kopie zapasowe zawierają komplet danych systemu, w tym dane osobowe i konfigurację integracji. Dlatego:

- przechowuj katalog kopii **poza katalogiem głównym aplikacji** i poza katalogiem publicznym serwera WWW,
- **szyfruj archiwa** hasłem i przechowuj hasło w bezpiecznym miejscu – Manager backupów pobiera plik w niezmienionej postaci,
- nadawaj użytkownikowi serwera WWW wyłącznie prawo **odczytu** do katalogu kopii,
- ogranicz liczbę kont z uprawnieniami administratora, ponieważ każdy administrator może pobrać kopię,
- monitoruj wolne miejsce w katalogu kopii – parametr **Pojemność folderu kopii zapasowej** jest widoczny w panelu [Serwer - konfiguracja](/administrator-guides/logs/server-configuration).

## FAQ

### Czy Manager backupów tworzy kopie zapasowe YetiForce?

Nie. Manager backupów służy tylko do przeglądania i pobierania gotowych plików kopii. Kopie należy tworzyć zewnętrznym skryptem, np. uruchamianym cyklicznie przez CRON serwera. Zobacz [Jak wykonać kopię zapasową aplikacji YetiForce](/developer-guides/environments/backup-yetiforce-app).

### Dlaczego widzę komunikat „Manager backupów jest wyłączony”?

Parametr `BACKUP_PATH` w pliku `config/Components/Backup.php` jest pusty. Ustaw w nim ścieżkę bezwzględną do katalogu z kopiami zapasowymi.

### Dlaczego mój plik kopii nie jest widoczny na liście?

Najczęstsze przyczyny to rozszerzenie spoza listy `EXT_TO_SHOW` (np. nieskompresowany plik `.sql`), brak prawa odczytu dla użytkownika serwera WWW lub niedozwolone znaki w nazwie pliku.

### Czy przez Manager backupów można usunąć lub przywrócić kopię?

Nie. Panel nie usuwa plików ani nie przywraca systemu. Retencją kopii zarządza skrypt wykonujący backup, a przywracanie wykonuje się ręcznie zgodnie z artykułem [Migracja lub przywracanie systemu](/developer-guides/environments/system-migration-or-recovery).

### Jakie formaty plików obsługuje Manager backupów?

Domyślnie: `7z`, `bz2`, `gz`, `rar`, `tar`, `tar.bz2`, `tar.gz`, `tar.lzma`, `tbz2`, `tgz`, `zip` i `zipx`. Listę można zmienić w parametrze `EXT_TO_SHOW`.
