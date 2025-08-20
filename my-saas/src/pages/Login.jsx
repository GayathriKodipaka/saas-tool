// src/pages/Login.jsx
import { useState } from "react";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { Card, Container, Form, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [err,setErr]=useState(""); const nav=useNavigate();

  const login = async (e)=>{
    e.preventDefault(); setErr("");
    try { await signInWithEmailAndPassword(auth,email,password); nav("/"); }
    catch(e){ setErr(e.message); }
  };
  const google = async ()=>{
    try { await signInWithPopup(auth, new GoogleAuthProvider()); nav("/"); }
    catch(e){ setErr(e.message); }
  };

  return (
    <Container style={{maxWidth:480}}>
      <Card className="p-4">
        <h3 className="mb-3">Log in</h3>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={login}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
          </Form.Group>
          <div className="d-flex gap-2">
            <Button type="submit">Login</Button>
            <Button variant="outline-secondary" onClick={google}>Google</Button>
          </div>
        </Form>
        <div className="mt-3">No account? <Link to="/signup">Sign up</Link></div>
      </Card>
    </Container>
  );
}
