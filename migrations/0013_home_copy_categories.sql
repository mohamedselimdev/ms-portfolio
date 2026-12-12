-- Homepage copy, clearer project categories, and two weaker entries moved to draft.
-- Each change only applies while the field still holds the previous value, so newer CMS edits are kept.
-- Rollback: set the two projects back to "published" and edit the copy from the dashboard.

-- New categories: business systems and websites.
UPDATE docs
SET value = json_insert(value, '$.categories[#]', json('{"id":"cat-business","order":5,"status":"published","updatedAt":"2026-12-12T00:00:00.000Z","slug":"business-systems","name":{"en":"Business Systems","ar":"أنظمة إدارة"},"icon":"layout-grid"}'))
WHERE key = 'content'
  AND NOT EXISTS (SELECT 1 FROM json_each(docs.value, '$.categories') WHERE json_extract(json_each.value, '$.slug') = 'business-systems');

UPDATE docs
SET value = json_insert(value, '$.categories[#]', json('{"id":"cat-websites","order":6,"status":"published","updatedAt":"2026-12-12T00:00:00.000Z","slug":"websites","name":{"en":"Websites","ar":"مواقع"},"icon":"globe"}'))
WHERE key = 'content'
  AND NOT EXISTS (SELECT 1 FROM json_each(docs.value, '$.categories') WHERE json_extract(json_each.value, '$.slug') = 'websites');

-- Recategorize projects that were still in the catch-all "web-apps", and hide the two weakest entries.
UPDATE docs
SET value = json_set(value, '$.projects', (
  SELECT json_group_array(json(
    CASE
      WHEN json_extract(p.value, '$.slug') IN ('pricing-calculator', 'store-admin-dashboard')
        AND json_extract(p.value, '$.status') = 'published'
        THEN json_set(p.value, '$.status', 'draft')
      WHEN json_extract(p.value, '$.category') = 'web-apps' THEN json_set(p.value, '$.category',
        CASE json_extract(p.value, '$.slug')
          WHEN 'shrouk' THEN 'e-commerce'
          WHEN 'ryadom' THEN 'healthcare'
          WHEN 'al-daftar' THEN 'business-systems'
          WHEN 'shams' THEN 'business-systems'
          WHEN 'noor-business-os' THEN 'business-systems'
          WHEN 'hesban' THEN 'business-systems'
          WHEN 'elshafey-fertilizers' THEN 'business-systems'
          WHEN 'hager-el-desouky' THEN 'websites'
          WHEN 'menna-mostafa' THEN 'websites'
          WHEN 'portfolio-cms' THEN 'websites'
          ELSE 'web-apps'
        END)
      ELSE p.value
    END))
  FROM (SELECT value FROM json_each(docs.value, '$.projects') ORDER BY key) AS p
)),
updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE key = 'content';

-- Replace generic marketing lines with concrete ones.
UPDATE docs
SET value = json_set(value, '$.hero.note', json('{"en":"Stores, clinics and business systems, live for real clients.","ar":"متاجر وعيادات وأنظمة إدارة تعمل لعملاء حقيقيين."}'))
WHERE key = 'content'
  AND json_extract(value, '$.hero.note.en') = 'Turning ideas into powerful web experiences.';

UPDATE docs
SET value = json_set(value,
    '$.about.title', json('{"en":"I build the software","ar":"أبني البرامج"}'),
    '$.about.highlight', json('{"en":"small businesses run on","ar":"التي تُدار بها الأعمال"}'))
WHERE key = 'content'
  AND json_extract(value, '$.about.title.en') = 'Building digital products';

UPDATE docs
SET value = json_set(value, '$.pages.ctaSubtitle', json('{"en":"Tell me what you need. I reply with a clear plan, a price range and a timeline. Available for freelance work.","ar":"أخبرني بما تحتاجه، وسأرد عليك بخطة واضحة وسعر تقريبي ومدة تنفيذ. متاح للعمل الحر."}'))
WHERE key = 'content'
  AND json_extract(value, '$.pages.ctaSubtitle.en') = 'Let''s discuss your idea and turn it into a powerful digital product. I''m available for freelance work.';
