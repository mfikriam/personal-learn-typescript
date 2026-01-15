//-------Enums-------//

// // PascalCase
// const enum Size {
//   Small = 1,
//   Medium,
//   Large,
// }

// const mySize: Size = Size.Medium;
// console.log(mySize);

//-------Functions-------//

// function calculateTax(income: number, taxYear: number = 2022): number {
//   if (taxYear < 2022) return income * 1.2;
//   return income * 1.3;
// }

// calculateTax(10_000);

//-------Objects-------//

// let employee: {
//   readonly id: number;
//   name: string;
//   retire: (date: Date) => void;
// } = {
//   id: 1,
//   name: 'Mosh',
//   retire: (date: Date) => {
//     console.log(date);
//   },
// };

//-------Advanced Types-------//

// type Employee = {
//   readonly id: number;
//   name: string;
//   retire: (date: Date) => void;
// };

// let employee: Employee = {
//   id: 1,
//   name: 'Mosh',
//   retire: (date: Date) => {
//     console.log(date);
//   },
// };

//-------Union Types-------//

// function kgToLbs(weight: number | string): number {
//   // Narrowing
//   if (typeof weight === 'number') return weight * 2.2;
//   else return parseInt(weight) * 2.2;
// }

// kgToLbs(10);
// kgToLbs('10kg');

//-------Intersection Types-------//

// type Draggable = {
//   drag: () => void;
// };

// type Resizeable = {
//   resize: () => void;
// };

// type UIWidget = Draggable & Resizeable;

// let textBox: UIWidget = {
//   drag: () => {},
//   resize: () => {},
// };

//-------Literal Types-------//

// type Quantity = 50 | 100;
// let quantity: Quantity = 50;

// type Metric = 'cm' | 'inch';

//-------Nullable Types-------//

// function greet(name: string | null | undefined) {
//   if (name) console.log(name.toUpperCase());
//   else console.log('Hola');
// }

// greet(undefined);

//-------Optional Chaining-------//

type Customer = {
  birthday?: Date;
};

function getCustomer(id: number): Customer | null {
  return id === 0 ? null : { birthday: new Date() };
}

let customer = getCustomer(1);

// Optional property access operator
console.log(customer?.birthday?.getFullYear());

// Optional element access operator
// customers?.[0]

// Optional call
let log: any = null;
log?.('a');
