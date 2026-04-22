## Automatic Gen...

//get the data and then take only the first record...

//getting the keys of the object...

const object1 = {
  a: 'somestring',
  b: 42,
  c: false
};

console.log(Object.keys(object1));
// expected output: Array ["a", "b", "c"]

// then generate the header and columns based on the keys...

## format should be like this... we can generate it using for-loop...
//input will be an array of objects
//required Output...
const columns = [{
        Header: 'Name',
        accessor: 'name'
    }, {
        Header: 'Age',
        accessor: 'age'
    }]

keys = ["a", "b", "c"];
let requiredColumn = [];
for(let i = 0 ; i < keys.length; i++){
    let x = keys[i].split("_");
    let a = x[0];
    let b = x[1];
    requiredColumn.push({header:`${a} ${b}` , accessor:'${keys[i]}'})
}
return requiredColumn;

### working...

### how to make  a button in the react table...
https://codepen.io/Gowthami_AMP/pen/MzNKev?editors=1010

### to edit button in react-table
https://codepen.io/damiansito/pen/WOvjVz/?editors=0010

worked table edition:
https://stackoverflow.com/questions/56775842/i-want-to-create-a-button-inside-a-cell-of-react-table-column

Styling the react-table with Material-ui
https://blog.logrocket.com/building-styling-tables-react-table-v7/

to make the toggling of the columns that are visible to the user...
example 1: https://codesandbox.io/s/dark-waterfall-mpznm
example 2: https://codesandbox.io/s/03x3r0vx1l
example 3: https://codesandbox.io/s/github/tannerlinsley/react-table/tree/master/examples/column-hiding?file=/src/App.js:1306-1327    -> Perfect example...

Nice things to see about some React projects and tools:
https://github.com/gargroh/

To show only the default columns in the screen...
with the help of this one...
https://github.com/tannerlinsley/react-table/issues/1880

