import * as migration_20261005_172544_initial from './20261005_172544_initial';
import * as migration_20261005_220716_site_settings from './20261005_220716_site_settings';
import * as migration_20261006_045506_products_categories from './20261006_045506_products_categories';
import * as migration_20261006_051102_orders_shop_settings from './20261006_051102_orders_shop_settings';
import * as migration_20261019_194234_media_source_url from './20261019_194234_media_source_url';
import * as migration_20261019_195808_blog from './20261019_195808_blog';
import * as migration_20261019_205309_prescription_requests from './20261019_205309_prescription_requests';
import * as migration_20261020_190656_legal_pages from './20261020_190656_legal_pages';
import * as migration_20261028_160627_uploadthing_storage from './20261028_160627_uploadthing_storage';
import * as migration_20261028_174732_product_options from './20261028_174732_product_options';
import * as migration_20261128_190908_booking_link from './20261128_190908_booking_link';

export const migrations = [
  {
    up: migration_20261005_172544_initial.up,
    down: migration_20261005_172544_initial.down,
    name: '20261005_172544_initial',
  },
  {
    up: migration_20261005_220716_site_settings.up,
    down: migration_20261005_220716_site_settings.down,
    name: '20261005_220716_site_settings',
  },
  {
    up: migration_20261006_045506_products_categories.up,
    down: migration_20261006_045506_products_categories.down,
    name: '20261006_045506_products_categories',
  },
  {
    up: migration_20261006_051102_orders_shop_settings.up,
    down: migration_20261006_051102_orders_shop_settings.down,
    name: '20261006_051102_orders_shop_settings',
  },
  {
    up: migration_20261019_194234_media_source_url.up,
    down: migration_20261019_194234_media_source_url.down,
    name: '20261019_194234_media_source_url',
  },
  {
    up: migration_20261019_195808_blog.up,
    down: migration_20261019_195808_blog.down,
    name: '20261019_195808_blog',
  },
  {
    up: migration_20261019_205309_prescription_requests.up,
    down: migration_20261019_205309_prescription_requests.down,
    name: '20261019_205309_prescription_requests',
  },
  {
    up: migration_20261020_190656_legal_pages.up,
    down: migration_20261020_190656_legal_pages.down,
    name: '20261020_190656_legal_pages',
  },
  {
    up: migration_20261028_160627_uploadthing_storage.up,
    down: migration_20261028_160627_uploadthing_storage.down,
    name: '20261028_160627_uploadthing_storage',
  },
  {
    up: migration_20261028_174732_product_options.up,
    down: migration_20261028_174732_product_options.down,
    name: '20261028_174732_product_options',
  },
  {
    up: migration_20261128_190908_booking_link.up,
    down: migration_20261128_190908_booking_link.down,
    name: '20261128_190908_booking_link'
  },
];
