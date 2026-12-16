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

| Archive | Contents | Example name |
| --- | --- | --- |
| Database | Full SQL dump including routines, triggers and events | `database_2026-12-15_03-06.sql.7z` |
| Application files | Application directory with configuration and customisations, without cache | `user_html_2026-12-15_03-06.7z` |
| Storage | Attachments, documents and user files | `user_storage_2026-12-15_03-06.7z` |

The date and time in the file name show when the backup was made. You can browse and download the files in the [Backup Manager](/administrator-guides/system-tools/backup-manager) panel.

## How large a backup is

The size depends on the amount of data. In a typical production instance:

- the database takes a few MB after compression,
- application files take tens of MB,
- **storage makes up the vast majority of the size** – from hundreds of MB to several GB or more.

When planning space on your own storage, consider the number of backups you keep. You can see the size of a backup for your instance in the Backup Manager panel.

## Encryption and the backup password

Every archive is encrypted with **AES-256**, and file names inside the archive are encrypted too. The contents cannot be read without the password.

The password is not sent automatically. We provide it **on the customer's request, from an authorised e-mail address**. This lets the customer open the backup independently, without YetiForce's help.

## Backup retention

The backup script keeps a limited number of the latest archives on the server. By default these are **3 database backups, 3 application file backups and 2 storage backups**. Older archives are deleted **only after a new backup has completed successfully**. If a backup fails, rotation is skipped and the existing backups stay untouched.

Regardless of the backups kept on the server, all backups are sent to **two independent data centers**. The number of backups and how long they are kept there depend on YetiForce's internal security policies.

## Backup monitoring

All YetiForce cloud services are monitored continuously. The result of every backup is recorded, and a missing or failed backup is detected by the monitoring system. When a problem occurs, the YetiForce team fixes the cause and, if needed, restarts the backup or the data transfer manually. Customers are informed about critical problems.

## Sending backups to your own NAS or SFTP server

Backups can be transferred automatically to the customer's infrastructure. The recommended solution is **rsync over SSH (SFTP)**: the transfer is encrypted, authentication uses a key, and the protocol is supported by practically every NAS (Synology, QNAP, TrueNAS and others).

### Customer-side requirements

1. A NAS or server with SSH/SFTP (or rsync) enabled, reachable from the internet or through a VPN.
2. A dedicated user with access to a single backup directory.
3. A firewall rule allowing the IP address of the YetiForce server.
4. Enough free disk space.

YetiForce provides the customer with a public SSH key and the server IP address. No passwords are exchanged.

### Additional protection

To protect backups against ransomware and accidental deletion:

- enable **snapshots** on the NAS,
- or configure **pull** mode: the NAS downloads the files from the YetiForce server, and the YetiForce server has no permission to write or delete anything on the customer's side.

Storage is the largest archive, so it can be sent less often (for example once a week), while the database and application files are sent daily.

To enable the transfer, contact your account manager or YetiForce support.

## FAQ

### Which protocol do you recommend for sending backups to a NAS?

Rsync over SSH (SFTP) with key-based authentication. It is encrypted and supported by most NAS devices.

### Are backups encrypted?

Yes. All archives are encrypted with AES-256, including file names. We provide the password on the customer's request from an authorised e-mail address.

### How long are backups kept?

By default, 3 database backups, 3 application file backups and 2 storage backups on the server. For longer retention, send backups to your own storage.

### How will I know that a backup or transfer failed?

We monitor backups and transfers continuously, fix errors and restart the transfer manually when needed. We inform customers about critical problems. You can also see the dates of the latest files in the [Backup Manager](/administrator-guides/system-tools/backup-manager) and on your own NAS.
