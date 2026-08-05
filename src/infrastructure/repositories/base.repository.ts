/**
 * Base Repository Interface following clean architecture principles.
 * Defines standard CRUD contracts for data infrastructure implementations.
 */
export interface IBaseRepository<T, CreateDTO = Partial<T>, UpdateDTO = Partial<T>> {
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(item: CreateDTO): Promise<T>;
  update(id: string, item: UpdateDTO): Promise<T>;
  delete(id: string): Promise<boolean>;
}

/**
 * Base Abstract Repository providing shared utility methods for data sources.
 */
export abstract class BaseRepository<
  T,
  CreateDTO = Partial<T>,
  UpdateDTO = Partial<T>,
> implements IBaseRepository<T, CreateDTO, UpdateDTO> {
  abstract findById(id: string): Promise<T | null>;
  abstract findAll(): Promise<T[]>;
  abstract create(item: CreateDTO): Promise<T>;
  abstract update(id: string, item: UpdateDTO): Promise<T>;
  abstract delete(id: string): Promise<boolean>;
}
