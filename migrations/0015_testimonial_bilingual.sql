-- Testimonial name/company become bilingual so the English page has no Arabic leftovers.
UPDATE docs
SET value = json_set(
  value,
  '$.testimonials[0].name', json('{"en":"Ibrahim","ar":"ابراهيم"}'),
  '$.testimonials[0].company', json('{"en":"Hema Phone","ar":"هيما فون"}')
)
WHERE key = 'content'
  AND json_type(value, '$.testimonials[0].name') = 'text'
  AND json_extract(value, '$.testimonials[0].name') = 'ابراهيم';
