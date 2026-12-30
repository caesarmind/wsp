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
    UPDATE OAuthApps SET WorkspaceAppID = '' WHERE WorkspaceAppID IS NULL;
    ALTER TABLE OAuthApps ALTER COLUMN WorkspaceAppID SET DEFAULT '';
    ALTER TABLE OAuthApps ALTER COLUMN WorkspaceAppID SET NOT NULL;
END IF;
END $$;
