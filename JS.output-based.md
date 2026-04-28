### 1. Problem 1

```js


let a = 10;

function test() {
  console.log(a);
  let a = 20;
}

test();


Answer :-

`ReferenceError`

Because:


let a is hoisted
but in TDZ


Execution:


test scope:
let a (TDZ)

console.log(a) ❌
```

### problem 2.

```js

console.log(a)

var a = 10

Output :-
undefined

Why

var is hoisted

var a;
console.log(a)
a = 10
```

### 3. Problem 3

```js

for(var i=0;i<3;i++){
    setTimeout(()=>{
        console.log(i)
    },1000)
}
Output : -
3
3
3

Why

Because:

var is function scoped
loop finishes first
i becomes 3
timeout runs later
```

### 4. Problem 4

```js
let obj = {a:1}

let obj2 = obj

obj2.a = 5

console.log(obj.a)
Output:-
5
Why:-

Objects assign by reference

obj ----\
         > same memory
obj2 ---/
```

### 5. Problem 5

```js

const obj = {
name:"JS",
getName:function(){
return this.name
}
}

const fn = obj.getName

console.log(fn())
Output:-
undefined
Why:-

this lost context

fn() → window.fn()
FIX
const fn = obj.getName.bind(obj)
```

### 6. Problem 6

```js
function outer(){

let count = 0

return function(){
count++
console.log(count)
}

}

const fn = outer()

fn()
fn()
fn()

Output:-
1
2
3
- Why

Closure remembers variable

outer scope preserved
```

### 7. Problem 7.

```js

function test(){
console.log(a)
var a = 10

console.log(b)
let b = 20
}

test()
Output
undefined
ReferenceError
Why

var → hoisted undefined
let → TDZ error

Execution:

var a
console.log(a) // undefined

let b (TDZ)
console.log(b) // error
```
