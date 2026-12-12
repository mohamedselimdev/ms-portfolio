-- Remove filler sentences and generic phrases from the live content.
-- Rollback: restore the previous text from the dashboard (Projects, Services, Pages).

UPDATE docs
SET value = replace(replace(value,
  ' No usage figures are claimed here.', ''),
  ' لا أذكر هنا أرقام استخدام لعدم توفر قياس مؤكد.', '')
WHERE key = 'content';

UPDATE docs
SET value = json_set(value, '$.pages.contactTitle', json('{"en":"Tell me about your *project*","ar":"احكيلي عن *مشروعك*"}'))
WHERE key = 'content'
  AND json_extract(value, '$.pages.contactTitle.en') = 'Turn your idea into a *powerful digital product*';

UPDATE docs
SET value = replace(replace(replace(replace(value,
  'Pixel-perfect implementation from Figma designs with smooth interactions.',
  'Figma designs turned into responsive pages that match the mockups on phones and desktops.'),
  'تنفيذ دقيق لتصاميم Figma مع تفاعلات سلسة.',
  'تحويل تصاميم Figma إلى صفحات متجاوبة تطابق التصميم على الموبايل والكمبيوتر.'),
  'Robust backends, REST APIs and database design for scalable applications.',
  'Backends, REST APIs and database design for apps that have to handle real orders and bookings.'),
  'أنظمة خلفية متينة وواجهات REST وتصميم قواعد بيانات لتطبيقات قابلة للتوسع.',
  'أنظمة خلفية وواجهات REST وتصميم قواعد بيانات لتطبيقات تتعامل مع طلبات وحجوزات حقيقية.')
WHERE key = 'content';

-- Weakest projects (no live link, personal or student work) go to draft. Set them back to "published" in the dashboard to undo.
UPDATE docs
SET value = json_set(value, '$.projects', (
  SELECT json_group_array(json(
    CASE
      WHEN json_extract(p.value, '$.slug') IN ('noor-business-os', 'collabflow', 'hesban', 'ryadom')
        AND json_extract(p.value, '$.status') = 'published'
        THEN json_set(p.value, '$.status', 'draft')
      ELSE p.value
    END))
  FROM (SELECT value FROM json_each(docs.value, '$.projects') ORDER BY key) AS p
))
WHERE key = 'content';
