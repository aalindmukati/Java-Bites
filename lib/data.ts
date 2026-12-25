import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { supabase } from './supabase';
import { slugify } from './utils';

const fetchVendorsCached = unstable_cache(
  async () => {
    const { data, error } = await supabase
      .from('vendors')
      .select(
        'id, slug, name, description, cuisine_type, location_in_court, is_open, image_url, phone_number, menu_items(id, name, price, category, is_veg)'
      );

    if (error && (error.code === '42703' || error.message?.includes('slug'))) {
      const fallback = await supabase
        .from('vendors')
        .select(
          'id, name, description, cuisine_type, location_in_court, is_open, image_url, phone_number, menu_items(id, name, price, category, is_veg)'
        );

      if (fallback.error) {
        console.error('Error fetching vendors:', fallback.error);
        return [];
      }
      return (fallback.data ?? []).map((v) => ({
        ...v,
        slug: ((v as Record<string, unknown>).slug as string) || slugify(v.name),
      }));
    }

    if (error) {
      console.error('Error fetching vendors:', error);
      return [];
    }

    return (data ?? []).map((v) => ({
      ...v,
      slug: v.slug || slugify(v.name),
    }));
  },
  ['all-vendors'],
  { revalidate: 60, tags: ['vendors', 'menu_items'] }
);

export const getVendors = cache(fetchVendorsCached);

const fetchAllReviewRatingsCached = unstable_cache(
  async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select('vendor_id, rating');

    if (error) {
      console.error('Error fetching review ratings:', error);
      return [];
    }
    return data ?? [];
  },
  ['all-review-ratings'],
  { revalidate: 60, tags: ['reviews'] }
);

export const getVendorsWithRatings = cache(async () => {
  const [vendors, allReviews] = await Promise.all([
    getVendors(),
    fetchAllReviewRatingsCached(),
  ]);

  const statsMap = new Map<string, { sum: number; count: number }>();
  for (const r of allReviews) {
    const current = statsMap.get(r.vendor_id) || { sum: 0, count: 0 };
    current.sum += r.rating;
    current.count += 1;
    statsMap.set(r.vendor_id, current);
  }

  return vendors.map((vendor) => {
    const stats = statsMap.get(vendor.id);
    const avgRating = stats && stats.count > 0 ? stats.sum / stats.count : 0;
    return {
      ...vendor,
      avgRating,
      reviewCount: stats?.count || 0,
    };
  });
});

export const getVendorById = cache(async (id: string) => {
  const fetchById = unstable_cache(
    async () => {
      const { data, error } = await supabase
        .from('vendors')
        .select('id, slug, name, description, cuisine_type, location_in_court, is_open, image_url, phone_number')
        .eq('id', id)
        .single();

      if (error && (error.code === '42703' || error.message?.includes('slug'))) {
        const fallback = await supabase
          .from('vendors')
          .select('id, name, description, cuisine_type, location_in_court, is_open, image_url, phone_number')
          .eq('id', id)
          .single();

        if (fallback.error) {
          console.error('Supabase error:', fallback.error);
          return null;
        }
        return fallback.data
          ? {
              ...fallback.data,
              slug: ((fallback.data as Record<string, unknown>).slug as string) || slugify(fallback.data.name),
            }
          : null;
      }

      if (error) {
        console.error('Supabase error:', error);
        return null;
      }

      return data
        ? {
            ...data,
            slug: data.slug || slugify(data.name),
          }
        : null;
    },
    [`vendor-id-${id}`],
    { revalidate: 60, tags: ['vendors'] }
  );

  return fetchById();
});

export const getVendorBySlug = cache(async (slug: string) => {
  const fetchBySlug = unstable_cache(
    async () => {
      const { data, error } = await supabase
        .from('vendors')
        .select('id, slug, name, description, cuisine_type, location_in_court, is_open, image_url, phone_number')
        .eq('slug', slug)
        .single();

      if (error && (error.code === '42703' || error.message?.includes('slug'))) {
        const all = await getVendors();
        const found = all.find((v) => v.slug === slug || slugify(v.name) === slug);
        return found
          ? {
              id: found.id,
              slug: found.slug,
              name: found.name,
              description: found.description,
              cuisine_type: found.cuisine_type,
              location_in_court: found.location_in_court,
              is_open: found.is_open,
              image_url: found.image_url,
              phone_number: (found as Record<string, unknown>).phone_number as string | undefined,
            }
          : null;
      }

      if (error) {
        const all = await getVendors();
        const found = all.find((v) => v.slug === slug || slugify(v.name) === slug);
        if (found) {
          return {
            id: found.id,
            slug: found.slug,
            name: found.name,
            description: found.description,
            cuisine_type: found.cuisine_type,
            location_in_court: found.location_in_court,
            is_open: found.is_open,
            image_url: found.image_url,
            phone_number: (found as Record<string, unknown>).phone_number as string | undefined,
          };
        }
        console.error('Supabase error fetching vendor by slug:', error);
        return null;
      }

      return data;
    },
    [`vendor-slug-${slug}`],
    { revalidate: 60, tags: ['vendors'] }
  );

  return fetchBySlug();
});

export const getMenuItems = cache(async (vendorId: string) => {
  const fetchItems = unstable_cache(
    async () => {
      const { data, error } = await supabase
        .from('menu_items')
        .select('id, vendor_id, name, price, category, is_veg')
        .eq('vendor_id', vendorId)
        .order('category');

      if (error) {
        console.error('Supabase error:', error);
        return [];
      }

      return data ?? [];
    },
    [`menu-items-${vendorId}`],
    { revalidate: 60, tags: ['menu_items'] }
  );

  return fetchItems();
});

export const getReviews = cache(async (vendorId: string) => {
  const fetchReviews = unstable_cache(
    async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('id, vendor_id, reviewer_name, rating, review_text, created_at')
        .eq('vendor_id', vendorId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        return [];
      }

      return data ?? [];
    },
    [`reviews-${vendorId}`],
    { revalidate: 60, tags: ['reviews'] }
  );

  return fetchReviews();
});
