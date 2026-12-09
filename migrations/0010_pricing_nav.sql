-- Pricing calculator page: add it to the main navigation between Services and Contact.
UPDATE docs
SET value = json_insert(
      value,
      '$.navigation[#]',
      json_object(
        'id', 'nav-pricing',
        'order', 5,
        'status', 'published',
        'updatedAt', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'),
        'key', 'pricing',
        'href', '/pricing',
        'label', json_object('en', 'Pricing', 'ar', 'الأسعار')
      )
    ),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE key = 'content'
  AND NOT EXISTS (
    SELECT 1 FROM json_each(docs.value, '$.navigation') WHERE json_extract(value, '$.id') = 'nav-pricing'
  );

-- Keep Contact last.
UPDATE docs
SET value = json_set(
      value,
      (SELECT '$.navigation[' || j.key || '].order' FROM json_each(docs.value, '$.navigation') j WHERE json_extract(j.value, '$.id') = 'nav-contact'),
      6
    )
WHERE key = 'content'
  AND EXISTS (SELECT 1 FROM json_each(docs.value, '$.navigation') WHERE json_extract(value, '$.id') = 'nav-contact');
