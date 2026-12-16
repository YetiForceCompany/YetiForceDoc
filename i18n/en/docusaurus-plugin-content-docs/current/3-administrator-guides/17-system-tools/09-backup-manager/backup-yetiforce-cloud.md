---
title: Backups in the YetiForce cloud
description: 'How YetiForce backups work in the cloud: contents, AES-256 encryption, retention, monitoring, sending backups to your NAS/SFTP.'
keywords:
  - cloud backup
  - YetiForce cloud backup
  - backup to NAS
  - SFTP
  - rsync
  - AES-256 encryption
  - backup retention
  - YetiForce
tags:
  - backup
  - System tools
---

This article describes how **backups of a YetiForce instance in the YetiForce cloud** work, and how a customer can receive backups on their own infrastructure (NAS, SFTP server). Browsing and downloading backups from the application is described in [Backup Manager](/administrator-guides/system-tools/backup-manager).

## Key facts

- A backup is made **every night**, without affecting users.
- A backup consists of three separate archives: the **database**, the **application files** and **storage** (attachments and documents).
- Archives use the **7z** format with **AES-256** encryption, including file names. The password is unique to each instance.
- The result of every backup is **monitored** by the YetiForce team.
- As an additional option, backups can also be **transferred automatically to the customer's infrastructure**.

## What a backup contains

| Archive           | Contents                                                                   |
| ----------------- | -------------------------------------------------------------------------- |
| Database          | Full SQL dump including routines, triggers and events                      |
| Application files | Application directory with configuration and customisations, without cache |
| Storage           | Attachments, documents and user files                                      |

The date and time in the file name show when the backup was made. You can browse and download the files in the [Backup Manager](/administrator-guides/system-tools/backup-manager) panel.

## How large a backup is

The size depends on the amount of data. In a typical production instance:

Hasło nie jest wysyłane automatycznie. Wydajemy je **na prośbę klienta, z autoryzowanego adresu e-mail**.

## Retencja kopii

Na serwerze przechowywane są najnowsze kopie zapasowe:

- baza danych: 3 kopie,
- pliki aplikacji: 3 kopie,
- storage: 2 kopie.

The password is not sent automatically. We provide it **on the customer's request, from an authorised e-mail address**. This lets the customer open the backup independently, without YetiForce's help.

## Backup retention

The backup script keeps a limited number of the latest archives on the server. By default these are **3 database backups, 3 application file backups and 2 storage backups**. Older archives are deleted **only after a new backup has completed successfully**. If a backup fails, rotation is skipped and the existing backups stay untouched.

### Wymagania po stronie klienta

1. NAS lub serwer z włączonym SSH/SFTP (lub rsync), dostępny z internetu albo przez VPN.
2. Dedykowany użytkownik z dostępem tylko do jednego katalogu kopii.
3. Zezwolenie w zaporze sieciowej dla adresu IP serwera YetiForce.
4. Wystarczająca ilość wolnego miejsca na dysku.

All YetiForce cloud services are monitored continuously. The result of every backup is recorded, and a missing or failed backup is detected by the monitoring system. When a problem occurs, the YetiForce team fixes the cause and, if needed, restarts the backup or the data transfer manually. Customers are informed about critical problems.

### Sending backups to your own NAS or SFTP server

Backups can be transferred automatically to the customer's infrastructure. The recommended solution is **rsync over SSH (SFTP)**: the transfer is encrypted, authentication uses a key, and the protocol is supported by practically every NAS (Synology, QNAP, TrueNAS and others).

- włącz **migawki (snapshoty)** na NAS,
- albo skonfiguruj tryb **pobierania (pull)** – NAS sam pobiera pliki z serwera YetiForce, a serwer YetiForce nie ma uprawnień do zapisu ani usuwania danych po stronie klienta.

Aby uruchomić wysyłkę, skontaktuj się z opiekunem lub wsparciem YetiForce.

## FAQ

### Additional protection

To protect backups against ransomware and accidental deletion:

### Czy kopie są szyfrowane?

Storage is the largest archive, so it can be sent less often (for example once a week), while the database and application files are sent daily.

### Jak długo przechowywane są kopie?

Na serwerze domyślnie 3 kopie bazy danych, 3 kopie plików aplikacji i 2 kopie storage. Dłuższą retencję zapewnisz, wysyłając kopie na własny nośnik.
