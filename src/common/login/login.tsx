import React,{useState} from "react";
import "./login.css";
import Food from "../../assets/images/login.jpg";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import {users} from "../../config/config"
import { useNavigate } from "react-router";

const Login = () => {

  const [email,setEmail]=useState("");
  const [passward,setPassward]=useState<any>("");
  const navigate= useNavigate();

  const signIn=()=>{
    const userinformation =users.find((item:any)=>{
      return item.email===email
    });
    
    if (userinformation?.pass == passward) {
      navigate("/dashboard");
      window.location.reload();
       sessionStorage.setItem("userInfo",JSON.stringify(userinformation));
    }else{
      alert("Incorrect password");  
    }
  }; 

  return (
    <div className="login-container">
        <section className="login-section">
            <section className="login-img-sec">
              <img className="image" src={Food} alt="food"/> 
            </section> 
                  <section className="login-input-sec">
                    
                  <Form
                    onSubmit={(event)=>{
                      event.preventDefault();
                      signIn();
                    }}
                  >
                      <Form.Group className="mb-3 d-grid"controlId="fromBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" required 
                        onChange={(event)=>{
                          setEmail(event.target.value);
                        }}/>
                        <Form.Text className="text-muted">
                          we'll never share your email with anyone else.
                          </Form.Text>
                      </Form.Group>

                      <Form.Group className="mb-3 d-grid"controlId="fromBasicPassword">
                        <Form.Label>Passward</Form.Label>
                        <Form.Control type="passward" placeholder="passward" required
                        onChange={(event)=>{
                          setPassward(event.target.value);
                        }}/>
                      </Form.Group>
                      <Button style={{width:"100%"}} variant="primary" type="submit">
                        Submit
                      </Button>
                      </Form>
                </section>
              </section>
           </div>
  )
}


export default Login;
