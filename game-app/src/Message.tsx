
//PascalCasing
function Message() {
  //JSX : JavaScript XML
  const name = "Player";
  if (!name) {
    return <div>Hello Guest!</div>;
  }
  return <div>Hello, {name}!</div>;

}

export default Message;