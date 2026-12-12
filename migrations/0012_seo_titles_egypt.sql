-- SEO: name Egypt and the main services in the homepage title and description.
-- Only applies while the title is still the previous default, so a newer CMS edit is never overwritten.
-- Rollback (restores the previous title; run the description backup first, see below):
--   UPDATE docs SET value = json_set(value,
--     '$.seo.title.en', 'Mohamed Selim | Software Engineer & Full Stack Developer',
--     '$.seo.title.ar', 'محمد سليم | مهندس برمجيات ومطور ويب متكامل')
--   WHERE key = 'content';
-- Backup before applying:
--   npx wrangler d1 execute ms-portfolio-db --remote --command "SELECT json_extract(value, '$.seo') FROM docs WHERE key = 'content'"
UPDATE docs
SET value = json_set(value,
    '$.seo.title.en', 'Mohamed Selim | Software Engineer & Full-Stack Web Developer in Egypt',
    '$.seo.title.ar', 'محمد سليم | مهندس برمجيات ومطور ويب ومتاجر إلكترونية في مصر',
    '$.seo.description.en', 'Software engineer in Egypt building online stores, booking, inventory and sales systems, admin dashboards and websites for businesses in Cairo, Giza and 6th of October.',
    '$.seo.description.ar', 'مهندس برمجيات ومطور ويب في مصر: متاجر إلكترونية، أنظمة حجز، أنظمة مخزون ومبيعات، لوحات تحكم ومواقع للشركات والمحلات في القاهرة والجيزة و6 أكتوبر.'),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE key = 'content'
  AND json_extract(value, '$.seo.title.en') = 'Mohamed Selim | Software Engineer & Full Stack Developer';
