const PropChild1 = (x) => {
  console.log(x);
  return (
    <div>
      <h1>I Am Prop Child 1</h1>
      <h2>{x.prop1}</h2>
      <h2>{x.prop2.ename}</h2>
      <h2>{x.prop3[2]}</h2>
    </div>
  );
};
export default PropChild1;
