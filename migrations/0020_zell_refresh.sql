-- Refreshed ZELL screenshots and text. Skips an entry whose gallery was edited in the CMS.
UPDATE docs
SET value = json_set(docs.value,
      '$.projects[' || z.key || '].image', '/images/projects/zell/cover-v2.webp',
      '$.projects[' || z.key || '].gallery[0].src', '/images/projects/zell/cover-v2.webp',
      '$.projects[' || z.key || '].gallery[1].src', '/images/projects/zell/runway-v2.webp',
      '$.projects[' || z.key || '].gallery[2].src', '/images/projects/zell/look-v2.webp',
      '$.projects[' || z.key || '].gallery[3].src', '/images/projects/zell/shop-v2.webp',
      '$.projects[' || z.key || '].gallery[4].src', '/images/projects/zell/campaign-v2.webp',
      '$.projects[' || z.key || '].gallery[5].src', '/images/projects/zell/home-ar-v2.webp',
      '$.projects[' || z.key || '].gallery[6].src', '/images/projects/zell/mobile-v2.webp',
      '$.projects[' || z.key || '].gallery[4].caption.en', 'Campaign section',
      '$.projects[' || z.key || '].gallery[4].caption.ar', 'قسم الحملة',
      '$.projects[' || z.key || '].overview.en', 'ZELL is a self-initiated concept, not a client project: a front-end demo of a streetwear store with five looks, fifteen pieces and a size finder. It takes no payments and processes no orders.',
      '$.projects[' || z.key || '].overview.ar', 'ظل مشروع مفاهيمي ذاتي وليس عملًا لعميل: نموذج واجهة أمامية لمتجر ملابس ستريت وير بخمس إطلالات وخمس عشرة قطعة وأداة لتقدير المقاس. لا توجد فيه عمليات دفع ولا استقبال طلبات.',
      '$.projects[' || z.key || '].updatedAt', '2027-01-01T18:00:00.000Z'),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
FROM (SELECT p.key AS key FROM docs d, json_each(d.value, '$.projects') p
      WHERE d.key = 'content' AND json_extract(p.value, '$.id') = 'prj-zell'
        AND json_array_length(p.value, '$.gallery') = 7
        AND json_extract(p.value, '$.gallery[0].src') = '/images/projects/zell/cover.webp') AS z
WHERE docs.key = 'content';
