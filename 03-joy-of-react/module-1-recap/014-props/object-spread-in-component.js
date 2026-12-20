/*
  OBJECT SPREAD IN A COMPONENT ({...obj} as props)

  JSX is compiled into a function call, and all the props get collected
  into a single object. A spread inside the tag is just a normal
  JavaScript object spread into that props object.

    <FriendlyGreeting2 {...firstObject} />

  compiles to roughly:

    React.createElement(FriendlyGreeting2, { ...firstObject })

  Since firstObject is { name: "Haris" }, the props object becomes
  { name: "Haris" }. React passes it to the component as `props`,
  so props.name is "Haris".
*/

const firstObject = { name: "Haris" };


/*
  1) Every key in the object turns into its own prop

    const user = { name: "Haris", age: 25 };

    <FriendlyGreeting2 {...user} />
    // same as
    <FriendlyGreeting2 name="Haris" age={25} />
*/


/*
  2) Order matters: props are applied left to right, so whatever comes later wins

    <FriendlyGreeting2 {...firstObject} name="Bob" />  // name = "Bob"
    <FriendlyGreeting2 name="Bob" {...firstObject} />  // name = "Haris"

  This works the same way as plain JS:
*/

console.log({ ...firstObject, name: "Bob" }); // { name: "Bob" }
console.log({ name: "Bob", ...firstObject }); // { name: "Haris" }


/*
  3) It only goes one level deep

    const nested = { user: { name: "Haris" } };

    <FriendlyGreeting2 {...nested} />
    // same as
    <FriendlyGreeting2 user={{ name: "Haris" }} />
    // so it becomes a single prop called `user`, NOT `name`
    // inside the component: props.user.name
*/


/*
  GOTCHA: without the spread and braces, it's a boolean prop, not the variable

    <FriendlyGreeting2 firstObject />
    // same as
    <FriendlyGreeting2 firstObject={true} />
    // props = { firstObject: true }, so props.name is undefined
*/
