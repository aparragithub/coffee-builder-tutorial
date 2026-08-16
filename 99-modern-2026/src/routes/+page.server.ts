import { getCatalog } from '$lib/application/get-catalog';
import { drizzleCatalogRepository } from '$lib/server/database/drizzle-catalog-repository';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ catalog: await getCatalog(drizzleCatalogRepository) });
