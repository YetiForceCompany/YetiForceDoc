---
title: Backup Manager
description: 'Backup Manager in YetiForce: configure BACKUP_PATH and EXT_TO_SHOW, browse backup directories and download database, application and storage backups from the admin panel.'
keywords:
  - Backup Manager
  - backup
  - download backup
  - BACKUP_PATH
  - EXT_TO_SHOW
  - System tools
  - YetiForce
tags:
  - backup
  - System tools
preview: backup-manager-2.jpg
---

**Backup Manager** is a YetiForce admin panel that lets you browse the backup directory and download backup files directly from the browser, without SSH or FTP access to the server.

In short: Backup Manager **does not create backups**. It only lists the archives stored in the directory set in the `BACKUP_PATH` parameter of `config/Components/Backup.php`. Backups must be created separately, for example by a script run from CRON, as described in [How to back up the YetiForce application](/developer-guides/environments/backup-yetiforce-app).

## Where to find Backup Manager

The panel is available in the menu:

**Software configuration → System tools → Backup Manager**

Panel URL: `index.php?module=Backup&parent=Settings&view=Index`

Only users with administrator privileges can access the panel.

![Backup Manager - list of backup directories](backup-manager-1.jpg)

## How to enable Backup Manager

By default, `BACKUP_PATH` is empty and the panel is disabled.

### "Backup Manager is disabled" message

This message means the configuration is missing – `BACKUP_PATH` in `config/Components/Backup.php` is empty. To fix it, set the backup directory path as described in the steps below.

![Backup Manager - disabled panel message when BACKUP_PATH is not configured](backup-manager-disabled.jpg)

To enable the panel:

1. Prepare a directory on the server where your backup mechanism saves archives, e.g. `/home/backup/yetiforce`.
2. Grant the web server user (e.g. `www-data`) read access to this directory and its files.
3. Set the absolute path to the directory in [config/Components/Backup.php](https://doc.yetiforce.com/code/classes/Config-Components-Backup.html).
4. Refresh the **Backup Manager** panel.

```php
/** Backup catalog path. */
public static $BACKUP_PATH = '/home/backup/yetiforce';

/** Allowed extensions to show on the list. */
public static $EXT_TO_SHOW = ['7z', 'bz2', 'gz', 'rar', 'tar', 'tar.bz2', 'tar.gz', 'tar.lzma', 'tbz2', 'tgz', 'zip', 'zipx'];
```

### Configuration parameters

| Parameter     | Default value                                                                                            | Description                                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `BACKUP_PATH` | `''` (empty)                                                                                             | Absolute path to the main backup directory. An empty value disables the panel.                                              |
| `EXT_TO_SHOW` | `['7z', 'bz2', 'gz', 'rar', 'tar', 'tar.bz2', 'tar.gz', 'tar.lzma', 'tbz2', 'tgz', 'zip', 'zipx']` | File extensions shown on the list and available for download. Files with other extensions (e.g. `.sql`, `.log`) are hidden. |

:::warning

If the directory set in `BACKUP_PATH` does not exist, is not a directory or cannot be read, the panel displays the message: _The system cannot access the specified backup directory. Please make sure the path and granted permissions are correct._ Check the path, the web server user's permissions and any `open_basedir` restrictions in the PHP configuration.

:::

## How to browse backups

The **Backup list** panel consists of two parts:

- **directory list** – subdirectories of the current directory; click a name to open it, and click **[..]** to go one level up,
- **file table** – backup files in the current directory.

The file table contains the columns:

- **File name** – archive name,
- **Modified date** – date and time of the last file modification, i.e. in practice when the backup finished writing,
- **File size** – file size,
- **Download** – download button.

You can sort the table by any column, filter it with the **Search** field and set the number of entries per page (**Show** 10, 25, 50 or 100).

![Backup Manager - database backups in the db directory](backup-manager-2.jpg)

The subdirectory structure depends entirely on your backup script. We recommend keeping backups in separate directories, as in the example above:

- `db` – database dumps, e.g. `demo_2026-12-15_00-24.sql.7z`,
- `files` – application file backups, e.g. `demo_html_2026-12-15_00-24.7z`,
- `storage` – backups of the `storage` directory with user files, e.g. `demo_storage_2026-12-15_00-24.7z`.

The date and time in the file name make it easy to find the right backup, and comparing the sizes of consecutive archives helps spot an incomplete or corrupted backup (e.g. one much smaller than the previous ones).

![Backup Manager - application file backups in the files directory](backup-manager-3.jpg)

### Which files and directories are shown

The panel shows only items that meet all of these conditions:

- the file extension is on the `EXT_TO_SHOW` list,
- the file or directory is readable by the web server user,
- the file or directory name contains no disallowed characters.

If an expected file is missing from the list, check its extension and permissions first.

## How to download a backup

Click <kbd>Download</kbd> next to the file. The file is downloaded as is, without extra compression or changes. Downloading large archives may take a while, depending on the file size and the connection between the server and your computer.

:::tip

Use the downloaded backup for a test restore on a separate environment. The procedure is described in [System migration or recovery](/developer-guides/environments/system-migration-or-recovery).

:::

:::info

Using the YetiForce cloud? How backups are made, encrypted and retained, how to send them to your own NAS and how to restore locally is described in [Backups in the YetiForce cloud](/administrator-guides/system-tools/backup).

:::

## Security

Backups contain all system data, including personal data and integration settings. Therefore:

- keep the backup directory **outside the application root** and outside the web server's public directory,
- **encrypt archives** with a password and store it securely – Backup Manager downloads files unchanged,
- give the web server user **read-only** access to the backup directory,
- limit the number of administrator accounts, because every administrator can download backups,
- monitor free space in the backup directory – the **Backup directory capacity** parameter is shown in the [Server - configuration](/administrator-guides/logs/server-configuration) panel.

## FAQ

### Does Backup Manager create YetiForce backups?

No. Backup Manager only browses and downloads existing backup files. Backups must be created by an external script, e.g. run periodically by the server's CRON. See [How to back up the YetiForce application](/developer-guides/environments/backup-yetiforce-app).

### Why do I see the "Backup Manager is disabled" message?

The `BACKUP_PATH` parameter in `config/Components/Backup.php` is empty. Set it to the absolute path of the backup directory.

### Why is my backup file not on the list?

The most common causes are an extension not on the `EXT_TO_SHOW` list (e.g. an uncompressed `.sql` file), no read permission for the web server user, or disallowed characters in the file name.

### Can I delete or restore a backup in Backup Manager?

No. The panel does not delete files or restore the system. Backup retention is handled by the backup script, and restoring is done manually as described in [System migration or recovery](/developer-guides/environments/system-migration-or-recovery).

### Which file formats does Backup Manager support?

By default: `7z`, `bz2`, `gz`, `rar`, `tar`, `tar.bz2`, `tar.gz`, `tar.lzma`, `tbz2`, `tgz`, `zip` and `zipx`. You can change the list in the `EXT_TO_SHOW` parameter.
