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

## Encryption and backup password

Each archive is encrypted using the **AES-256** algorithm, and the filenames within the archive are also encrypted. Without the password, it is impossible to read the contents of the backup.

The password will not be sent automatically. We provide it **upon the client's request, sent from an authorized email address**.

## Backup retention

The latest backups are stored on the server:

- database: 3 copies,
- application files: 3 copies,
- storage: 2 copies.

The password is not sent automatically. We provide it **on the customer's request, from an authorised e-mail address**. This lets the customer open the backup independently, without YetiForce's help.

## Send backups to your own NAS or SFTP server

Backups can be automatically transferred to the client's infrastructure. The recommended solution is **rsync over SSH (SFTP)** – the transfer is encrypted, authentication is performed via a key, and the protocol is supported by virtually every NAS (Synology, QNAP, TrueNAS, and others).

### Client-side requirements

1. A NAS or a server with SSH/SFTP (or rsync) enabled, accessible from the internet or via a VPN.
2. A dedicated user with access to only one backup directory.
3. Allow the YetiForce server IP address in the firewall.
4. Sufficient free disk space.

YetiForce provides the client with an SSH public key and the server's IP address. Passwords are not exchanged.

### Sending backups to your own NAS or SFTP server

To protect backups against ransomware and accidental deletion:

- enable **snapshots** on the NAS,
- or configure the **pull** mode – the NAS itself retrieves files from the YetiForce server, while the YetiForce server has no permissions to write or delete data on the client side.

To enable this functionality, please contact your account manager or YetiForce support.

## FAQ

### Which protocol do you recommend for transferring backups to a NAS?

Rsync over SSH (SFTP) with key-based authentication. It is encrypted and supported by most NAS devices.

### Are the copies encrypted?

Yes. All archives are encrypted using the AES-256 algorithm, including the filenames. We provide the password upon the client's request, sent from an authorized email address.

### How long are the copies stored?

By default, the server holds 3 copies of the database, 3 copies of application files, and 2 copies of storage data. You can ensure longer-term retention by sending copies to your own storage.
