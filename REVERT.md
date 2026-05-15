# How to go back to the smartphone model (before friendly UI)

No GitHub or git account needed.

## Backup location (on your Mac)

`/Users/apple/Documents/piezo-folder/backups/smartphone-model/`

That folder is a snapshot of the phone-centered sim with engineering-style labels.

## Revert — copy backup over the live project

```bash
cd /Users/apple/Documents/piezo-folder
rsync -a --delete \
  --exclude node_modules --exclude dist --exclude backups \
  backups/smartphone-model/ ./
npm install
npm run dev
```

## Or open the backup only

Open `backups/smartphone-model` in Cursor and run `npm install` && `npm run dev` there. Your current `piezo-folder` stays unchanged.
