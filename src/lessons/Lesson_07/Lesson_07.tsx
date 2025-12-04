import {useState} from "react";
// создайте функцию , которая бы принимала 
// следущие параметры : код погоды и функция 
import Button from "components/Button/Button"
import Input from "components/Input/Input"
import Counter from "components/Counter/Counter"
import "./styles.css";
import { WEATHER_CODES } from "./type"
import Feedback from "components/Feedback/Feedback"
// !! Есть 2 основных способа вызова перерендера(обновления) компонента:
// 1 - изменения state(посредством вызова функции setState())
// 2 - изменение props
function Lesson_07() {
  // 12. enum
  // Создайте функцию, которая бы принимала следующие параметры:
  //   код погоды и функция decode, которая дает расшифровку погоды по коду.
  //   Функция должна возвращать строку, описывающую погоду. Таблица соответствия
  //   код-описание: SQ – шквал PO – пыльный вихрь FC - торнадо BR – дымка
  //   (видимость от 1 до 9 км) HZ – мгла (видимость менее 10 км) FU – дым
  //   (видимость менее 10 км) DS - пыльная буря (видимость менее 10 км) SS -
  //   песчаная буря (видимость менее 10 км) Подсказка: удобно использовать в
  //   одном из методов switch-case:
  const decode = (weatherCode: string): string => {
    switch (weatherCode) {
      case WEATHER_CODES.SQ: {
        return "шквал";
      }
      case WEATHER_CODES.PO: {
        return "пыльный вихрь";
      }
      case WEATHER_CODES.FC: {
        return "торнадо";
      }
      case WEATHER_CODES.BR: {
        return "дымка (видимость от 1 до 9 км)";
      }
      case WEATHER_CODES.HZ: {
        return "мгла (видимость менее 10 км)";
      }
      case WEATHER_CODES.FU: {
        return "дым (видимость менее 10 км)";
      }
      case WEATHER_CODES.DS: {
        return "пыльная буря (видимость менее 10 км)";
      }
      case WEATHER_CODES.SS: {
        return "песчаная буря (видимость менее 10 км) ";
      }
      default:
        return "This code doesnt exist";
    }
  };
  const weather = decode(WEATHER_CODES.DS);
  console.log(weather);
  


// 13. Generic - связан с type
// generic <>- Способ передачи аргументов в тип
type ArrayGenerator<Type> = Type[]
// до использования generic
// const stringsArray:string[] = ["a", "b", "c"];
// const numbersArray: number[] = [1,2,3,4,5];
// const booleanArray: boolean[] =[true,false,true];

    // после использования generic
const stringsArray:ArrayGenerator<string> = ["a", "b", "c"];
const numbersArray: ArrayGenerator<number> = [1,2,3,4,5];
const booleanArray: ArrayGenerator<boolean> =[true,false,true];
// Generic with Objects
interface Item3Value {
model:string;
articul:number;

}
interface Item <ValueType> {
type:string
value: ValueType;
}
const item1: Item<number> = {
type : "TV",
value: 12356789

}
const item2 : Item <string>= {
type: "PC",
value: "Xiaomi, Model123"

}
const item3 :Item <Item3Value>= {
    type:"PC",
    value: {
 model:"apple",
 articul:12345,

    },
};

const [like, setLike] = useState(0); // Если мы ничего не передаем в качестве аргумента функции useState(), то 1 элемент массива, который эта функция возвращает === undefined
  const [dislike, setDislike] = useState(0);

  const onLike = () => {
    setLike((prevValue) => {
      return prevValue + 1;
    });
  };

  const onDislike = () => {
    setDislike((prevValue) => prevValue + 1);
  };

  const resetResults = () => {
    setLike(0);
    setDislike(0);
  };

const [count, setCount] = useState<number>(0);

  const onPlus = () => {
   
   setCount((prevValue:number) => {
     return prevValue + 1;
   });
   };

 const onMinus = () => {
    setCount((prevValue:number) => {
       return prevValue - 1;
   });
};

const sendRequest=()=>{
    // fetch ("/url", {
    //     method:"POST",
    //     body:`${count}`,
    // })
console.log("Отправка данных на сервер", count);

};
return(<div className="lesson_07_page_wrapper">
    <Button name="Send request"/>
    <Input name ="userName" label="User Name"/>
    <Counter count={count} onMinus={onMinus} onPlus={onPlus}/>
    <Feedback like={like} dislike={dislike} onLike={onLike} onDislike={onDislike} resetResults={resetResults}/>
    

</div>);
};
export default Lesson_07;
    
