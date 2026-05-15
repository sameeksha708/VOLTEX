# How to go back to the smartphone model (before friendly UI)

No GitHub account needed. A full copy of that version lives on your Mac:

**`/Users/apple/Documents/piezo-folder-smartphone-backup`**

## Revert (replace current project with the backup)

```bash
rsync -a --delete \
  --exclude node_modules --exclude dist \
  /Users/apple/Documents/piezo-folder-smartphone-backup/ \
  /Users/apple/Documents/piezo-folder/
cd /Users/apple/Documents/piezo-folder
npm install
npm run dev
```

## Or just open the backup folder

Open `piezo-folder-smartphone-backup` in Cursor and run `npm install` && `npm run dev` there — nothing is overwritten.

## After reverting

The friendly-UI version is whatever is in `piezo-folder` until you run the commands above.
