-- Hema Phone storefront screenshots retaken from the live site.
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/cover.webp', '/images/projects/hema-phone/cover-live.webp');
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/products.webp', '/images/projects/hema-phone/products-live.webp');
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/order.webp', '/images/projects/hema-phone/order-live.webp');
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/mobile.webp', '/images/projects/hema-phone/mobile-live.webp');
UPDATE docs SET value = replace(value, '"Cart and order confirmation"', '"Cart and checkout"');
UPDATE docs SET value = replace(value, '"السلة وتأكيد الطلب"', '"السلة وخطوات إتمام الطلب"');
-- Dashboard screenshots retaken from the current dashboard build with demo data.
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/admin-team.webp', '/images/projects/hema-phone/admin-team-live.webp');
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/dashboard-overview.webp', '/images/projects/hema-phone/dashboard-overview-live.webp');
UPDATE docs SET value = replace(value, '/images/projects/hema-phone/dashboard-orders.webp', '/images/projects/hema-phone/dashboard-orders-live.webp');
