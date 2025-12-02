import "./styles.css";
function Lesson_06() {
  // ts - все переменные типизированные
  // 1 тип. string - строковый тип
  let userFullName: string = "John Johnson";
  let hello: string = `Hello, ${userFullName}`;
  //автоматическое определение типа
  let name = "Tom";
  // name автоматически определение типа
  // 2 тип . number - числовой
  let result: number = 56;
  result = 45.5;
  result = -10;
  result = NaN; //если есть ошибкаа в вычислениях
  result = Infinity;
  //4/0 - бесконечность ;
  console.log(result);
  let isAdmin: boolean = true;
  isAdmin = false;
  console.log(hello); //

  // 4. Массив
  //
  //
  //
  const animals: string[] = ["Tiger", "Lion", "Dog"];
  // добавить элемент массива
  animals.push("Cat");
  // сохдать массив чисел
  const numbers: number[] = [1, 2, 5, 6, 7];
  console.log(numbers);
  // 5. Tupel (кортеж)
  const userArray: [string, string, string, number] = [
    "name", 
    "Bob", 
    "23", 
    5
];
//6. Типизация функции
//6.1 Функция, которая что-то выполняет и ничего не возвращает 
 //void когда ничего не возвращает
const sayHi=(personalName:string):void=>{console.log('Hello, ${personalName}')}
// 2 способ
// const sayHi:(personalName:string)=>void=(personalName)=>{
// console.log(`Hello, ${personalName}`);

// }

//6.2 Функция, которая что-то возвращает 
const add=(a:number, b: number):number=>{
    return a+b
}
console.log(add(1,2));
//add(3,"20") - ошибка
//7 . any - любое число, когда не знаем тип пришедших данных

  let anyVariable:any="hello";
anyVariable=3;
anyVariable=[1,"a", true];
  ////////////////////////
  8. //null и underfined
  let count:null=null;
  //count=1;- ошибка только здесь null
 let year:undefined=undefined;
  
 //9. union  несколько типов данных
 let userAge1:undefined | number = undefined;
 // 10. Object
 interface User {
 firstName:string;
 age: number;

 }
 //создаем обЬект
 const userData:User = {
    firstName:"Olya",
    age:30,
    lastName:"Roy"
 };
 //Admin наследник User
 interface Admin extends User {
 isAdmin:boolean;

 }
 const adminData:Admin={
    isAdmin:true,
    firstName:"Katya",
    age:34,
   lastName:"Roy",
 };
 // можно дописать свойства по интерфейсу
 // если повторим имя интерфейса, то он дополнится 
 interface User {
    lastName:"Roy";
 }
 // 11.type
 type Animal = {
 name: string;
 };
 type GlobalAnimalProps ={
    isAnimal:boolean;
 }
 const animalData:Animal={
    name:"Lion"
 };
 const animalZoo: Animal | GlobalAnimalProps = {

    name : "Hipo",
    isAnimal:true,
 }
 //интерфейс чисто для обьектов, type нет 
 // у типа более широкое значение можно 
 // разные типы переменных присваивать и 
 // создавать новые типы
 type Color = string | number | null;
 let backColor:Color="black";
 backColor = 1234;
 let fontColor:Color="red";
 fontColor=null;
 return <div className="lesson_06_page_wrapper">Lesson_06;</div>;
}
export default Lesson_06;
// Animal[]