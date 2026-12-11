
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2, X, BookOpen } from "lucide-react";

import {
  addSubject,
  updateSubject,
  deleteSubject,
} from "../features/subjects/subjectsSlice";

function Subjects() {
  const dispatch = useDispatch();

  const subjects = useSelector(
    (state) => state.subjects.subjects
  );

  const [showForm, setShowForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingSubject) {
      dispatch(
        updateSubject({
          ...editingSubject,
          ...formData,
        })
      );
    } else {
      dispatch(
        addSubject({
          id: crypto.randomUUID(),
          ...formData,
        })
      );
    }

    closeForm();
  };

  const handleEdit = (subject) => {
    setEditingSubject(subject);
    setFormData({
      name: subject.name,
      code: subject.code,
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this subject?"
    );

    if (confirmDelete) {
      dispatch(deleteSubject(id));
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingSubject(null);
    setFormData({
      name: "",
      code: "",
    });
  };

  return (
    <div className="subjects-page">
      <div className="page-header">
        <div>
          <h1>Subject Management</h1>
          <p>
            Add, edit and manage academic subjects.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Subject
        </button>
      </div>

      {showForm && (
        <div className="form-modal">
          <div className="form-modal-content">
            <button
              className="modal-close"
              onClick={closeForm}
            >
              <X size={20} />
            </button>

            <form
              className="subject-form"
              onSubmit={handleSubmit}
            >
              <h2>
                {editingSubject ? "Edit Subject" : "Add New Subject"}
              </h2>

              <div className="form-group">
                <label>Subject Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter subject name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject Code</label>

                <input
                  type="text"
                  name="code"
                  placeholder="Enter subject code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {editingSubject ? "Update Subject" : "Add Subject"}
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={closeForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="subject-summary">
        <div className="subject-summary-icon">
          <BookOpen size={25} />
        </div>

        <div>
          <p>Total Subjects</p>
          <h2>{subjects.length}</h2>
        </div>
      </div>

      <div className="subjects-grid">
        {subjects.length === 0 ? (
          <div className="empty-message">
            No subjects available. Add your first subject.
          </div>
        ) : (
          subjects.map((subject) => (
            <div className="subject-card" key={subject.id}>
              <div className="subject-card-icon">
                <BookOpen size={24} />
              </div>

              <div className="subject-card-info">
                <h3>{subject.name}</h3>
                <p>Code: {subject.code}</p>
              </div>

              <div className="subject-card-actions">
                <button
                  className="edit-btn"
                  title="Edit Subject"
                  onClick={() => handleEdit(subject)}
                >
                  <Pencil size={17} />
                </button>

                <button
                  className="delete-btn"
                  title="Delete Subject"
                  onClick={() => handleDelete(subject.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Subjects;
