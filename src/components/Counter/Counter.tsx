// 1 ШАГ: Импортируем useState из библиотеки react
import {type CounterProps} from "./types";
import Button from "components/Button/Button";

import "./styles.css";

function Counter({count,onMinus,onPlus}:CounterProps) {
  
  // const [count, setCount] = useState<number>(0);

  // const onPlus = () => {
   
  //   setCount((prevValue:number) => {
  //     return prevValue + 1;
  //   });
  // };

  // const onMinus = () => {
  //   setCount((prevValue:number) => {
  //     return prevValue - 1;
  //   });
  // };

  return (
    <div className="counter_wrapper">
      <div className="button_control">
        <Button name="-" onClick={onMinus} />
      </div>
      <p className="count">{count}</p>
      <div className="button_control">
        <Button name="+" onClick={onPlus} />
      </div>
    </div>
  );
}

export default Counter;
