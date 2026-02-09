import { Stack } from "./stack";

export class ArrayStack <T> implements Stack<T>{
    private itens: T[];
    constructor(){
        this.itens=[];
    }
    push(item: T): void {
        this.itens.push(item);
    }
    get size(): number{
        return this.itens.length;
    }
    pop(): T | undefined{
        return this.itens.pop();
    } 
    peek(): T | undefined{
        return this.itens[this.itens.length-1];
    }
    isEmpty(): boolean {
        return this.itens.length === 0;
    }
    clear(): void{
        this.itens=[];
    }
}