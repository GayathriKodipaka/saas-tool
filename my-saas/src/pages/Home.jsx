// src/pages/Home.jsx
import { useEffect, useState } from "react";
import TopNav from "../components/TopNav";
import { useAuth } from "../context/AuthContext";
import { collection, addDoc, query, where, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import axios from "axios";
import { Container, Row, Col, Card, Button, Form, Table, Alert } from "react-bootstrap";

export default function Home() {
  const { user, role } = useAuth();
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [todos, setTodos] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const q = role==="admin"
      ? query(collection(db,"projects"))
      : query(collection(db,"projects"), where("ownerId","==", user.uid));
    const unsub = onSnapshot(q, (snap)=>{
      setProjects(snap.docs.map(d=>({id:d.id, ...d.data()})));
    }, (e)=> setErr(e.message));
    return () => unsub();
  }, [user, role]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then(r=>setTodos(r.data)).catch(()=>{});
  }, []);

  const createProject = async (e)=>{
    e.preventDefault();
    try {
      await addDoc(collection(db,"projects"), {
        name, status: "active", ownerId: user.uid, createdAt: serverTimestamp()
      });
      setName("");
    } catch(e){ setErr(e.message); }
  };

  return (
    <>
      <TopNav/>
      <Container>
        {err && <Alert variant="danger">{err}</Alert>}
        <Row className="g-4">
          <Col md={6}>
            <Card className="p-3">
              <h5 className="mb-3">My Projects {role==="admin" && "(all users)"}</h5>
              <Form onSubmit={createProject} className="d-flex gap-2 mb-3">
                <Form.Control placeholder="New project name" value={name} onChange={e=>setName(e.target.value)} required/>
                <Button type="submit">Add</Button>
              </Form>
              <Table striped hover responsive>
                <thead><tr><th>Name</th><th>Status</th><th>Owner</th></tr></thead>
                <tbody>
                  {projects.map(p=>(
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.status}</td>
                      <td>{p.ownerId}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="p-3">
              <h5 className="mb-3">API Integration (Todos)</h5>
              <ul className="mb-0">
                {todos.map(t => <li key={t.id}>{t.title}</li>)}
              </ul>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
