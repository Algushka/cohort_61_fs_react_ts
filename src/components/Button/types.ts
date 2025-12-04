// для типа кнопки

export type ButtonTypes = "submit" | "reset" | "button" | undefined;
export interface ButtonProps {
    name: string, 
    type?: ButtonTypes;
    onClick?: ()=> void;
   
}