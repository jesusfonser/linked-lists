export class LinkedList{
    
    constructor(){
        this.head = null;
    }

    append(value){
        const newNode = new Node();
        newNode.value = value;
        if (this.head == null) this.prepend(value);
        else{
            let pointo = this.head;

            while(pointo.nextNode != null){
                pointo = pointo.nextNode;
            }

            pointo.nextNode = newNode;
        }

    }

    prepend(value){
        const newNode = new Node();
        newNode.value = value;

        if (this.head == null) this.head = newNode;
        else{
            const newSecond = this.head;
            this.head = newNode;
            newNode.nextNode = newSecond;
        }
    }

    size(){
        if (this.head == null) return 0;
        let pointo = this.head;
        let counter = 0;

        while(pointo != null){
            counter++;
            pointo = pointo.nextNode;
        }
        
        return counter;
    }

    headest(){
        return this.head;
    }

    tail(){
        let pointo = this.head;
        while(pointo.nextNode != null){
            pointo = pointo.nextNode;
        }

        return pointo;
    }

    at(index){
        if(this.head == null) return null;
        let size = this.size();
        if (index >= size) return "Error"
        
        let pointo = this.head;

        for(let i = 0; i < index; i++){
            pointo = pointo.nextNode;
        }

        return pointo;
    }

    pop(){
        if(this.head == null) return "Error";
        if(this.head.nextNode == null) this.head = null;
        else{
            let pointo = this.head;
            while(pointo.nextNode.nextNode != null){
            pointo = pointo.nextNode;
        }
            pointo.nextNode = null;
        }
    }

    contains(value){
        if(this.head == null) return "Error";
        let comprobacion = false;

        let pointo = this.head;
        while(pointo != null && comprobacion === false){
            if(pointo.value === value) comprobacion = true;
            pointo = pointo.nextNode;
        }
        
        return comprobacion;
    }

    find(value){
        if(this.head == null) return "Error";

        let index = 0;
        let pointo = this.head;
        let found = false;

        while(pointo != null && found === false){
            if (pointo.value === value){
                found = true;
            }
            else{
                index++;
                pointo = pointo.nextNode;
            }
        }

        if(found) return `Encontrado ${value} en el índice ${index}`;
        return "No se ha encontrado el valor especificado.";
    }

    toString(){
        let dastring = '';
        if (this.head == null) return dastring;

        let pointo = this.head;
        let firststring = `( ${pointo.value} )`;
        dastring += firststring;
        pointo = pointo.nextNode;

        while(pointo != null){
            let onestring = ` -> ( ${pointo.value} )`;
            dastring += onestring; 
            pointo = pointo.nextNode;
        }

        return dastring;
    }
}

class Node{
    constructor(){
        this.value = null;
        this.nextNode = null;
    }
}

