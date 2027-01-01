### Permissions
**Manage backups** (`manage_backups`), **Restore backups** (`restore_backups`), **Delete backups** (`delete_backups`), **Manage backup destinations** (`manage_backup_destinations`). The recovery key also needs **Reveal secret values** (`reveal_secrets`).

### What a backup holds
- App: Volumes, Files, `./` folders of the compose file, the compose file and the variables. Not a Bind, not a database. The app is paused for about a second, up to 30 seconds when its data keeps changing.
- Database: a dump of that database, with no pause.
- The app or database must be running when the backup starts.

### Schedules
- At most every 15 minutes. The panel's default is once a night, at a minute between 03:00 and 03:59, in the browser's timezone. Scheduled backups of one server run one at a time.
- **Keep** is a count per schedule, 1 to 365, default 7. Older ones go after each successful run; the newest is never removed. Manual backups: 50 per destination.
- Deleting a schedule keeps its backups. Deleting the app or the database deletes them.

### Destinations
- An S3 bucket (Amazon S3, Cloudflare R2, Backblaze B2, DigitalOcean Spaces, Wasabi, MinIO, other) or a folder on a server. The key needs read, write and delete. Region defaults to `auto`.
- A team starts with one destination: **This server** when it can use the server Deplo runs on, else its first server, by name. A team with no server has none.
- Adding one tests it. Editing changes only the name and the keys: for another endpoint, bucket or folder, add a new one.
- A custom **Folder** and **This bucket is on my own network** need an instance admin. The folder must be absolute, exist and be empty.

### Encryption
Each destination has its own recovery key, saved as `deplo-backups-recovery-key-<destination>.txt`. Without Deplo:

```bash
age -d -i deplo-backups-recovery-key-nightly.txt backup.tar.gz.age > backup.tar.gz
```

Endings: app `.tar.gz.age`, PostgreSQL `.dump.gz.age`, MySQL and MariaDB `.sql.gz.age`, MongoDB `.archive.gz.age`, Redis `.rdb.gz.age`. A destination the panel marks as not encrypted was added before encryption existed.

### Restore
- It overwrites the data in place. The app must have been deployed once. From a file, the app keeps its current settings; accepted files are `.gz`, `.tgz` and `.age`. **Download** saves a backup decrypted.
- A PostgreSQL restore is one transaction: if it fails, nothing changed. Restored users have no password and cannot sign in until `ALTER ROLE reader LOGIN PASSWORD '...';`.

### Messages
| Message | Cause and fix |
| --- | --- |
| `write probe to bucket "..."` | The key cannot write |
| `reach bucket "..."` | Wrong endpoint or region |
| `bucket "..." does not exist` | Wrong name, or a key for another bucket |
| `backup store path "..." does not exist on this server` | Create the folder, or leave **Folder** empty |
| `... is not empty and holds no Deplo backups` | Use an empty folder |
| `... must not point at a private or internal address` | An instance admin turns on **This bucket is on my own network** |
| `... free, too little for this backup` | A server destination keeps a tenth of its disk free |
| `its data could not be copied within ... of pausing it` | The data changed too fast. A scheduled run tries again after 15 minutes; pick a quieter hour |
| `Missed the scheduled backup of ...` | The target was down, being restored or already being backed up |
| `Skipped a backup of ...` | It was not running on its server: stopped or crashed |
| `Nothing to back up yet for ...` | No file in its storage yet |
| `this backup is not the one Deplo wrote` | The file changed. Use another restore point |

### API and MCP
- GraphQL: `createDestination`, `updateDestination`, `testDestination`, `destinationRecoveryKey`, `deleteDestination`, `createBackupSchedule`, `updateBackupSchedule`, `deleteBackupSchedule`, `runAppBackup`, `runDatabaseBackup`, `cancelBackupRun`, `restoreBackup`, `deleteBackupRun`.
- MCP: `list_destinations`, `create_destination`, `test_destination`, `delete_destination`, `list_backups`, `set_backup_schedule`, `delete_backup_schedule`, `run_backup`, `cancel_backup_run`, `list_backup_runs`, `restore_backup`, `delete_backup_run`.

### Ask before
Every restore (the current data is lost), deleting a backup, and deleting a destination (its recovery key goes with it).
