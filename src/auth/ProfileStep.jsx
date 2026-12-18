import { useState } from "react";
import { isUsernameTaken } from "../storage";
import CropPhotoModal from "./CropPhotoModal";

// Username rules: 3–20 characters, lowercase letters, numbers, dot or underscore.
function checkUsername(username) {
  if (!username) return "Username is required";
  if (username.length < 3) return "Username must be at least 3 characters";
  if (!/^[a-z0-9._]{3,20}$/.test(username)) return "Use only lowercase letters, numbers, . or _ (max 20)";
  if (isUsernameTaken(username)) return "This username is already taken";
  return "";
}

// 3f — "Complete your profile". Every field, including the photo, is required.
export default function ProfileStep({ onSave }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto] = useState(""); // cropped photo as a data URL (so it fits in localStorage)
  const [photoToCrop, setPhotoToCrop] = useState("");
  const [fileError, setFileError] = useState("");
  const [submitted, setSubmitted] = useState(false); // show "required" errors only after first Continue

  // Errors are worked out fresh on every render, so they disappear as soon as a field is fixed.
  const errors = {
    photo: fileError || (photo ? "" : "Profile photo is required"),
    firstName: firstName.trim() ? "" : "First name is required",
    lastName: lastName.trim() ? "" : "Last name is required",
    username: checkUsername(username),
  };
  const show = (field) => (field === "username" && username ? errors.username : submitted && errors[field]);

  function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = ""; // allows picking the same file again
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) return setFileError("Invalid file. Please upload a JPG or PNG image.");
    if (file.size > 5 * 1024 * 1024) return setFileError("Image is too large. Max size is 5 MB.");
    setFileError("");
    setPhotoToCrop(URL.createObjectURL(file));
  }

  function handleSubmit() {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    onSave({ firstName: firstName.trim(), lastName: lastName.trim(), username, photo });
  }

  const inputClass = (field) => (show(field) ? "input has-error" : "input");

  return (
    <>
      <h2 className="center">Complete your profile</h2>
      <p className="muted center small">This is how fans will see you.</p>

      <label className={show("photo") || fileError ? "photo-picker has-error" : "photo-picker"}>
        {photo ? <img src={photo} alt="profile" /> : <span>👤</span>}
        <span className="plus">+</span>
        <input type="file" accept="image/png, image/jpeg" hidden onChange={handleFile} />
      </label>
      {(fileError || show("photo")) && <p className="error center">{fileError || errors.photo}</p>}

      <div className="two-cols">
        <div>
          <label>First Name *</label>
          <input className={inputClass("firstName")} placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          {show("firstName") && <p className="error">{errors.firstName}</p>}
        </div>
        <div>
          <label>Last Name *</label>
          <input className={inputClass("lastName")} placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          {show("lastName") && <p className="error">{errors.lastName}</p>}
        </div>
      </div>

      <label>Username *</label>
      <input
        className={inputClass("username")}
        placeholder="Choose a username"
        value={username}
        onChange={(e) => setUsername(e.target.value.toLowerCase().trim())}
      />
      {show("username") ? (
        <p className="error">{errors.username}</p>
      ) : username ? (
        <p className="green tiny">✓ creators.app/{username} is available</p>
      ) : (
        <p className="muted tiny">creators.app/yourname</p>
      )}

      <button className="btn primary full" onClick={handleSubmit}>Continue</button>

      {photoToCrop && (
        <CropPhotoModal
          src={photoToCrop}
          onCancel={() => setPhotoToCrop("")}
          onSave={(croppedPhoto) => { setPhoto(croppedPhoto); setPhotoToCrop(""); }}
          onFail={() => { setPhotoToCrop(""); setFileError("Upload failed. Please try another image."); }}
        />
      )}
    </>
  );
}
