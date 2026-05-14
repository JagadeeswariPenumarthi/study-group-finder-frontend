import { useState, useEffect } from "react";

const API = "http://localhost:8080/api";

export default function App() {
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]);
  const [tab, setTab] = useState("groups");
  const [groupForm, setGroupForm] = useState({ groupName: "", subject: "", schedule: "", location: "", maxMembers: "" });
  const [studentForm, setStudentForm] = useState({ name: "", email: "", subject: "", description: "" });
  const [search, setSearch] = useState("");

  useEffect(() => { loadGroups(); loadStudents(); }, []);

  async function loadGroups() {
    const res = await fetch(`${API}/groups`);
    setGroups(await res.json());
  }

  async function loadStudents() {
    const res = await fetch(`${API}/students`);
    setStudents(await res.json());
  }

  async function createGroup() {
    await fetch(`${API}/groups`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(groupForm) });
    loadGroups();
    setGroupForm({ groupName: "", subject: "", schedule: "", location: "", maxMembers: "" });
  }

  async function registerStudent() {
    await fetch(`${API}/students`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(studentForm) });
    loadStudents();
    setStudentForm({ name: "", email: "", subject: "", description: "" });
  }

  const filtered = groups.filter(g => g.subject.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ fontFamily: "Arial", maxWidth: 900, margin: "40px auto", padding: 20 }}>
      <h1 style={{ color: "#2c3e50" }}>📚 Peer Study Group Finder</h1>

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab("groups")} style={{ marginRight: 10, padding: "10px 20px", background: tab === "groups" ? "#2980b9" : "#ccc", color: "white", border: "none", borderRadius: 6, cursor: "pointer" }}>Study Groups</button>
        <button onClick={() => setTab("students")} style={{ padding: "10px 20px", background: tab === "students" ? "#2980b9" : "#ccc", color: "white", border: "none", borderRadius: 6, cursor: "pointer" }}>Students</button>
      </div>

      {tab === "groups" && (
        <div>
          <h2>Create a Group</h2>
          <input placeholder="Group Name" value={groupForm.groupName} onChange={e => setGroupForm({ ...groupForm, groupName: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Subject" value={groupForm.subject} onChange={e => setGroupForm({ ...groupForm, subject: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Schedule (e.g. Mon 6PM)" value={groupForm.schedule} onChange={e => setGroupForm({ ...groupForm, schedule: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Location" value={groupForm.location} onChange={e => setGroupForm({ ...groupForm, location: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Max Members" value={groupForm.maxMembers} onChange={e => setGroupForm({ ...groupForm, maxMembers: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <button onClick={createGroup} style={{ background: "#27ae60", color: "white", padding: "12px 24px", border: "none", borderRadius: 6, cursor: "pointer", marginTop: 8 }}>Create Group</button>

          <h2 style={{ marginTop: 30 }}>Search Groups</h2>
          <input placeholder="Search by subject..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }} />

          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
            <thead><tr style={{ background: "#2980b9", color: "white" }}>
              <th style={{ padding: 12 }}>Group</th><th style={{ padding: 12 }}>Subject</th><th style={{ padding: 12 }}>Schedule</th><th style={{ padding: 12 }}>Location</th><th style={{ padding: 12 }}>Max</th>
            </tr></thead>
            <tbody>{filtered.map(g => (
              <tr key={g.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: 12 }}>{g.groupName}</td>
                <td style={{ padding: 12 }}>{g.subject}</td>
                <td style={{ padding: 12 }}>{g.schedule}</td>
                <td style={{ padding: 12 }}>{g.location}</td>
                <td style={{ padding: 12 }}>{g.maxMembers}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {tab === "students" && (
        <div>
          <h2>Register as Student</h2>
          <input placeholder="Name" value={studentForm.name} onChange={e => setStudentForm({ ...studentForm, name: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Email" value={studentForm.email} onChange={e => setStudentForm({ ...studentForm, email: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Subject you're studying" value={studentForm.subject} onChange={e => setStudentForm({ ...studentForm, subject: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <input placeholder="Description" value={studentForm.description} onChange={e => setStudentForm({ ...studentForm, description: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0", borderRadius: 6, border: "1px solid #ccc" }} />
          <button onClick={registerStudent} style={{ background: "#27ae60", color: "white", padding: "12px 24px", border: "none", borderRadius: 6, cursor: "pointer", marginTop: 8 }}>Register</button>

          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 24 }}>
            <thead><tr style={{ background: "#2980b9", color: "white" }}>
              <th style={{ padding: 12 }}>Name</th><th style={{ padding: 12 }}>Email</th><th style={{ padding: 12 }}>Subject</th><th style={{ padding: 12 }}>Description</th>
            </tr></thead>
            <tbody>{students.map(s => (
              <tr key={s.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: 12 }}>{s.name}</td>
                <td style={{ padding: 12 }}>{s.email}</td>
                <td style={{ padding: 12 }}>{s.subject}</td>
                <td style={{ padding: 12 }}>{s.description}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}