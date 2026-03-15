import { useEffect, useRef, useState } from "react"

enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '/',
}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0')

    const [number, setNumber] = useState('0')

    const [prevNumber, setPrevNumber] = useState('0')
    
    const lastOperation = useRef<Operator | undefined>();

    useEffect(() => {
        if(lastOperation.current){
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        } else {
            setFormula(number);
        }
    },[number]);

    useEffect(() =>{
        const subResult = calculateSubResult();

        setPrevNumber(`${subResult}`);
    },[formula]);

    const clean = () => {
        setNumber('0')
        setPrevNumber('0');
        setFormula('0')

        lastOperation.current = undefined;
    };

    const toggleSing = () =>{
        if ( number.includes('-') ){
            return setNumber(number.replace('-', ''));
        }
        setNumber('-' + number);
    };

    const deleteLast = () => {
        let currentSing = '-';
        let temporalNumber = number;

        if(number.includes('-')){
            currentSing = '-';
            temporalNumber = number.substring(1)
        }

        if(temporalNumber.length >1){
            return setNumber(currentSing + temporalNumber.slice(0, -1));
        } 
            setNumber('0');
    };
    

    const setLastNumber = () => {
        calculateResult();
        //calculate result
        if(number.endsWith('.')){
            setPrevNumber(number.slice(0, -1))
        }
        setPrevNumber(number);
        setNumber('0');
    };

    const divideOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.divide;
    }

    const multiplyOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.multiply;
    }

    const subtracOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.subtract;
    }

    const addOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.add;
    }

    const calculateSubResult = () =>{

        const[ firstValue, operation, secondvalue ] = formula.split(' ');

        const num1 = Number(firstValue);
        const num2 = Number(secondvalue); //NaN

        if(isNaN(num2)) return num1;

        switch(operation){
            case Operator.add:
                return num1 + num2;
            case Operator.subtract:
                return num1 - num2;
            case Operator.multiply:
                return num1 * num2;
            case Operator.divide:
                return num1 / num2;
            
            default:
                throw new Error(`Operation ${operation} not implemented`);
        }
    }

    const calculateResult = () =>{
        const result = calculateSubResult();
        setFormula(`${result}`);

        lastOperation.current = undefined;
        setPrevNumber('0');
    }

    const buildNumber = (numberString: string) => {
       //Verficacion del decimal
       if (number.includes('.') && numberString === '.') return;

       if (number.startsWith('0') || number.startsWith('-0')){
            if (numberString === '.'){
                return setNumber(number + numberString);
            }

            //evaluar cero y no hay punto
            if(numberString === '0' && number.includes('.')){
                return setNumber(number + numberString);
            }

            //evaluar si es fdiferente de cero, no hay punto y es el primer numero
            if(numberString !== '0' && !number.includes('.')){
                return setNumber(numberString);
            }

            //evitar el 0000000.00
            if(numberString === '0' && !number.includes('.')){
                return;
            }

            return (number + numberString)





       }
       setNumber(number + numberString);
    };



    return{
        formula,
        number,
        prevNumber,

        //methods
        buildNumber,
        clean,
        toggleSing,
        deleteLast,

        divideOperation,
        multiplyOperation,
        subtracOperation,
        addOperation,
        calculateSubResult,
        calculateResult,
    }

}
