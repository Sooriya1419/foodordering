import React, { useEffect, useRef, useState } from'react';
import"./App.css";
import Login from './common/login/login';
import Header from "./common/header/header"
import Router from"./router/router";
import {getUserRole} from "./utils/utils";
import Sidebar from './common/sidebar/sidebar';


export default function App(){

  const isUserLogged = getUserRole();
  const sidebarTargetRef:any = useRef(null);
  const[targetWidth,setTargetWidth] = useState(0);

  const headerTargetRef:any = useRef(null);
  const[targetHeight,setTargetHeight] = useState(0); 



useEffect(()=> {
  if(sidebarTargetRef.current){
   setTargetWidth(sidebarTargetRef.current.offsetWidth);
  }
},[])

useEffect(()=> {
  if(headerTargetRef.current){
   setTargetHeight(headerTargetRef.current.offsetHeight);
  }
},[])

  if(!isUserLogged){
    return(
      <div>
        <Login/>
      </div>
    );
  }
  

    return(
      <main>
        <Header /> 
        <section style={{ marginTop: 84 }} className="screen-container">
          <Sidebar ref={sidebarTargetRef}></Sidebar>
          <div style={{marginTop:targetHeight}} ></div> 
          <div style={{ marginLeft: targetWidth,padding:20}}>
            <Router/>
          </div>
        </section>
           </main>
    
    )
  }


