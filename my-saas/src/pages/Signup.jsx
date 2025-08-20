// src/pages/Signup.jsx
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { Card, Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name,setName]=useState(""); const [email,setEmail]=useState("");
  const [password,setPassword]=useState(""); const [err,setErr]=useState("");
  const nav=useNavigate();

  const signup = async (e)=>{
    e.preventDefault(); setErr("");
    try {
      const cred = await createUserWithEmailAndPassword(auth,email,password);
      await updateProfile(cred.user, { displayName: name });
      // default role: user
      await setDoc(doc(db,"user_roles",cred.user.uid), { role:"user", email, name });
      // optional profile list for admin view
      await setDoc(doc(db,"user_profiles",cred.user.uid), { uid: cred.user.uid, email, name, createdAt: Date.now() });
      nav("/");
    } catch(e){ setErr(e.message); }
  };

  return (
    <Container style={{maxWidth:480}}>
      <Card className="p-4">
        <h3 className="mb-3">Sign up</h3>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={signup}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control value={name} onChange={e=>setName(e.target.value)} required/>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
          </Form.Group>
          <Button type="submit">Create Account</Button>
        </Form>
        <div className="mt-3">Have an account? <Link to="/login">Login</Link></div>
      </Card>
    </Container>
  );
}
