// src/pages/Admin.jsx
import { useEffect, useState } from "react";
import TopNav from "../components/TopNav";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import { httpsCallable, getFunctions } from "firebase/functions";
import { Container, Card, Table, Button, Alert } from "react-bootstrap";

export default function Admin() {
  const [users,setUsers]=useState([]); const [err,setErr]=useState("");
  useEffect(()=>{
    const q = query(collection(db,"user_profiles"), orderBy("createdAt","desc"));
    const unsub = onSnapshot(q, snap => {
      setUsers(snap.docs.map(d=>d.data()));
    }, e=>setErr(e.message));
    return () => unsub();
  }, []);

  const setRole = async (uid, role) => {
    try {
      const setUserRole = httpsCallable(getFunctions(), "setUserRole");
      await setUserRole({ targetUid: uid, role });
    } catch (e) { setErr(e.message); }
  };

  return (
    <>
      <TopNav/>
      <Container>
        {err && <Alert variant="danger">{err}</Alert>}
        <Card className="p-3">
          <h5>Manage Users</h5>
          <Table responsive hover>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.uid}>
                  <td>{u.name||"—"}</td>
                  <td>{u.email}</td>
                  <td>
                    {/* show role live by reading user_roles in UI is possible; keep buttons simpler */}
                  </td>
                  <td className="d-flex gap-2">
                    <Button size="sm" onClick={()=>setRole(u.uid, "user")}>Set User</Button>
                    <Button size="sm" variant="warning" onClick={()=>setRole(u.uid, "manager")}>Set Manager</Button>
                    <Button size="sm" variant="success" onClick={()=>setRole(u.uid, "admin")}>Set Admin</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      </Container>
    </>
  );
}
