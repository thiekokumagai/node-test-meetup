export interface Stack<T> {
  push(item: T): void;
  get size(): number;
  pop(): T | undefined;
  peek(): T | undefined;
  isEmpty(): boolean;
  
  clear(): void;
  /*toString(): string;*/
}