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

    head(){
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
        }


    }

    contains(value){

    }

    find(value){

    }

    toString(){

    }
}

class Node{
    constructor(){
        this.value = null;
        this.nextNode = null;
    }
}

