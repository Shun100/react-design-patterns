import { useState } from "react";
import type { ChangeEvent } from "react";

function UserForm() {
  const [name, setName] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => setName(event.target.value);

  return (
    <div>
      <h1>Controlled Components</h1>
      <label htmlFor="name">ユーザー名:</label>
      <input id="name" type="text" value={name} onChange={handleChange} />
    </div>
  );
}

export default UserForm;