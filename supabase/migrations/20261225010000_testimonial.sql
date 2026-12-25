alter table cms_items drop constraint cms_items_type_check;
alter table cms_items add constraint cms_items_type_check check(type in('post','service','project','page','faq','testimonial'));
