let name: string = 'dragon maiden'
const age: number = 26

name = 'kurokawa'

console.log(`My name is ${name}, i am ${age} years old.`)

function calculateSum(...numbers: number[]): number {
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
}

console.log(calculateSum(12,15,16,10));
