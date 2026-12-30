DO $$
DECLARE
    column_exist boolean := false;
BEGIN
SELECT count(*) != 0 INTO column_exist
    FROM information_schema.columns
    WHERE table_name = 'oauthapps'
    AND table_schema = current_schema()
    AND column_name = 'workspaceappid';
IF column_exist THEN
    ALTER TABLE OAuthApps ALTER COLUMN WorkspaceAppID DROP NOT NULL;
    ALTER TABLE OAuthApps ALTER COLUMN WorkspaceAppID DROP DEFAULT;
END IF;
END $$;
