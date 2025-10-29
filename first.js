const element1=React.createElement("h1",{id:"first",className:"avinash",style:{backgroundColor:"blue",fontSize:'30px',color:"pink"}},"Hello coder Army");
const element2=React.createElement("h2",{id:"second",className:"aviansh",style:{backgroundColor:"black",fontSize:"25px",color:"white"}},"kaise hai applog");
const div1=React.createElement("div",{},[element1,element2]);
const Reactroot=ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(div1);