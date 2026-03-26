function App(props){
    var a = props.no1;
    var b = props.no2;
    var c = props.do;
    if(c=="sum")
    {
        var ans = parseInt(a) + parseInt(b);
    }else{
        var ans= parseInt(a) + parseInt(b);
    }
    return(
        <>
        <h1>{props.children}
        </h1>
        A Value is {a}<br/>
        B value is {b}<br/>
        {c} is {ans}<br/>
            </>
    )
}
App.defaultProps={
    no2:1
}
export default App;