import {LinkedList} from "./script.js"

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

list.prepend("alpargata");
console.log(list.toString());
console.log(list.find("hamster"));
console.log(list.find("serpiente"));
console.log(list.size());
console.log(list.headest());