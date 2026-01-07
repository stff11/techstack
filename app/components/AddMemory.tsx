import { Form, useActionData, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useMemories } from "../context/MemoriesContext";

export default function AddMemory() {
  const memory = useActionData();
  const { addMemory } = useMemories();
  const navigate = useNavigate();

  useEffect(() => {
    if (memory) {
      addMemory(memory);
      navigate("/");
    }
  }, [memory]);

  return (
    <main className="add-memory">
      <h1>Add Memory</h1>

      <Form method="post" className="add-form">
        <label className="form-field">
          Title
          <input name="title" required />
        </label>

        <label className="form-field">
          Type
          <select name="type" required>
            <option value="gotcha">Gotcha</option>
            <option value="snippet">Snippet</option>
            <option value="library">Library</option>
            <option value="command">Command</option>
            <option value="note">Note</option>
          </select>
        </label>

        <label className="form-field">
          Tags (comma separated)
          <input name="tags" placeholder="react, hooks, auth" />
        </label>

        <label className="form-field">
          Content
          <textarea name="content" rows={6} required />
        </label>

        <button className="btn" type="submit">Save</button>
      </Form>
    </main>
  );
}