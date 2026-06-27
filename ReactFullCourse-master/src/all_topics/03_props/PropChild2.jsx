const PropChild2 = (x) => {
    console.log(x);
    let{data, obj:{id, ename}, arr} = x.propdata;
    return(
        <div>
            <h1>I Am Prop Child 2</h1>
            <h2>{data} {ename} my salary is {arr[2]} LPA </h2>
          
        </div>
    )
}
export default PropChild2;