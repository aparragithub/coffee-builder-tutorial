import type { CatalogRepository } from '$lib/domain/catalog-repository';

export function getCatalog(repository: CatalogRepository) {
	return repository.getCatalog();
}
