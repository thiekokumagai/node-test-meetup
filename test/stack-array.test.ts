import { describe,it, expect,beforeEach } from 'vitest'
import { ArrayStack } from '../src/array-stack';
import { Stack } from '../src/stack';

describe('Stack',() =>{
    let pilha: Stack<number>;
    beforeEach(()=>{
        pilha=new ArrayStack();
    })
   it('Inserir número da pilha',()=>{
        pilha.push(1);
        expect(pilha.size).toBe(1);
   }); 
   it('Inserir 2 números na pilha',()=>{
        pilha.push(1);
        pilha.push(2);
        expect(pilha.size).toBe(2);
   })
   it('Deve remover o último elemento da pilha',()=>{
        pilha.push(1);
        pilha.push(2);
        const item = pilha.pop();
        expect(item).toBe(2)
   })
   it('Deve remover o último elemento da pilha e tamanho seja 1',()=>{
        pilha.push(1);
        pilha.push(2);
        pilha.pop();
        expect(pilha.size).toBe(1)
   })
   it('Deve retornar o ultimo elemento inserido na pilha',()=>{
        pilha.push(1);
        pilha.push(2);
        pilha.pop();
        expect(pilha.peek()).toBe(1)
   })
   it('Deve retornar falso quando tiver algum item dentro da pilha',()=>{
        pilha.push(1);
        pilha.push(2);
        pilha.pop();
        expect(pilha.isEmpty()).toBe(false)
   })
   it('Deve retornar true quando tiver algo dentro da pilha',()=>{
        pilha.push(1);
        pilha.push(2);        
        pilha.pop();
        pilha.pop();
        expect(pilha.isEmpty()).toBe(true)
   })
   it('Deve limpar a pilha quando o clear for chamado',()=>{
        pilha.push(1);
        pilha.push(2); 
        pilha.clear();
        expect(pilha.isEmpty()).toBe(true)
   })
   it('Ao tentar remover algo da pilha e ela estiver vazia retornar undefined', ()=>{        
        const item = pilha.pop();
        expect(item).toBeUndefined()
   })
   it('Ao tentar listar o ultimo da pilha e estiver vazia retornar undefined', ()=>{        
        const item = pilha.peek();
        expect(item).toBeUndefined()
   })
})