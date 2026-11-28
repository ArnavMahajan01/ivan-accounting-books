-- 0020: which Google project published each workbook (spec 140q). With the drive.file scope a
-- project can open only the files it made, so after he changes project the app can tell which
-- workbooks it can no longer update (future idea F08). A short fingerprint of the client id
-- (12 hex characters), never the id. '' means published before this was recorded.

ALTER TABLE sheet_link ADD COLUMN project TEXT NOT NULL DEFAULT ''
  CHECK (project = '' OR (length(project) = 12 AND project NOT GLOB '*[^0-9a-f]*'));
