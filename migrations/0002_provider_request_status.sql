ALTER TABLE provider_requests ADD COLUMN status TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE provider_requests ADD COLUMN disposition TEXT;

UPDATE provider_requests SET status = 'reviewed', disposition = '/hover/' WHERE normalized_input IN ('hover', 'hover mail');
UPDATE provider_requests SET status = 'reviewed', disposition = '/qq/' WHERE normalized_input = 'qq.com';
UPDATE provider_requests SET status = 'reviewed', disposition = '/zimbra/' WHERE normalized_input IN ('dslextreme.com', 'peak.org', 'truvista.net', 'hartcom.net');
UPDATE provider_requests SET status = 'reviewed', disposition = 'skipped:client-app' WHERE normalized_input = 'edison mail';
UPDATE provider_requests SET status = 'reviewed', disposition = 'skipped:custom-domain' WHERE normalized_input = 'mail.proartsdesign.nl';
