// Metodos de Ordenamiento en JavaScript

// Que son los metodos de ordenamiento?
// Los metodos de ordenamiento son funciones que permiten organizar los 
// elementos de un arreglo en un orden especifico, ya sea ascendente o 
// descendente. Estos metodos son esenciales para manejar y analizar datos de
// manera eficiente.

// Metodo sort()
let frutas = ['Banana', 'Manzana', 'Naranja', 'Kiwi']
frutas.sort()
console.log(frutas) // ['Banana', 'Kiwi', 'Manzana', 'Naranja']

// Ordenamiento Numerico
let numeros = [40, 1, 34, 200, 57, 12]
//numeros.sort((a, b) => a - b)
//console.log(numeros) // [1, 12, 34, 40, 57, 200]

// Metodo reverse()
let letras = ['a', 'b', 'c', 'd']
letras.reverse()
console.log(letras) // ['d', 'c', 'b', 'a']

// Metodo Bubble Sort (Big O = O(n^2))
function bubbleSort(arr){
    const len = arr.length

    for(let i = 0; i < len - 1; i++){
        for(let j = 0; j < len - 1; j++){
            if(arr[j] > arr[j + 1]){
                const temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
            }
        }
    }

    return arr
}

const arregloOrdenado = bubbleSort([...numeros])
console.log(numeros) // [40, 1, 34, 200, 57, 12]
console.log(arregloOrdenado) // [1, 12, 34, 40, 57, 200]

// Metodo Selection Sort

function selectionSort(arr){
    let len = arr.length

    for(let i = 0; i < len - 1; i++){
        let min = i;
        for(let j = i + 1; j < len; j++){
            if(arr[j] < arr[min]){
                min = j
            }
        }

        if (min !== i){
            const temp = arr[i]
            arr[i] = arr[min]
            arr[min] = temp
        }
    }

    return arr
}

// [40, 1, 34, 200, 57, 12]
// [1, 40, 34, 200, 57, 12]
// [1, 12, 34, 200, 57, 40]
// [1, 12, 34, 200, 57, 40]
// [1, 12, 34, 40, 57, 200]

const orderBySelection = selectionSort([...numeros])
console.log(numeros)
console.log(orderBySelection)


// Quick Sort
// Merge Sort



