// src/components/EducationForm.jsx (simplified)
import React, { useState, useEffect } from "react";
import { createEducation, listEducations, updateEducation, removeEducation } from "../../lib/api-education";
import { isAuthenticated } from "../../lib/api-auth";

export default function EducationForm() {
  const [values, setValues] = useState({ school: "", degree: "", year: "" });
  const [list, setList] = useState([]);

  useEffect(() => { load(); }, []);
  const load = async () => { const data = await listEducations(); setList(data || []); };

  const submit = async e => {
    e.preventDefault();
    const res = await createEducation(values);
    if (res.error) alert(res.error); else { setValues({school:"", degree:"", year:""}); load(); }
  };

  const del = async id => { if (window.confirm("Delete?")) { await removeEducation(id); load(); } };

  return (
    <div>
      <h2>Education</h2>
      <form onSubmit={submit}>
        <input placeholder="School" value={values.school} onChange={e=>setValues({...values, school:e.target.value})}/>
        <input placeholder="Degree" value={values.degree} onChange={e=>setValues({...values, degree:e.target.value})}/>
        <input placeholder="Year" value={values.year} onChange={e=>setValues({...values, year:e.target.value})}/>
        <button type="submit">Add</button>
      </form>

      <ul>
        {list.map(item => (
          <li key={item._id}>
            {item.school} - {item.degree} ({item.year})
            {/* render edit UI as needed */}
            <button onClick={()=>del(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}