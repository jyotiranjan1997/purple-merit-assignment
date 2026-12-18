import { useRef, useState } from "react";

const SIZE = 240; // size of the crop circle on screen and of the saved image

// "Crop your photo" — zoom with the slider, then save a square image.
export default function CropPhotoModal({ src, onCancel, onSave, onFail }) {
  const [zoom, setZoom] = useState(1);
  const imageRef = useRef(null);

  function handleSave() {
    const img = imageRef.current;
    // Draw the centred, zoomed image onto a small canvas and turn it into text (a data URL).
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d");

    const scale = (SIZE / Math.min(img.naturalWidth, img.naturalHeight)) * zoom;
    const width = img.naturalWidth * scale;
    const height = img.naturalHeight * scale;
    ctx.drawImage(img, (SIZE - width) / 2, (SIZE - height) / 2, width, height);

    onSave(canvas.toDataURL("image/jpeg", 0.85));
  }

  return (
    <div className="backdrop" onClick={onCancel}>
      <div className="modal crop-modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="center">Crop your photo</h3>
        <p className="muted small center">For best results, use a PNG or JPG image at least 300 × 300px.</p>

        <div className="crop-area">
          <img
            ref={imageRef}
            src={src}
            alt="to crop"
            onError={onFail}
            style={{ transform: `scale(${zoom})` }}
          />
          <div className="crop-circle" />
        </div>

        <div className="row">
          <span className="small">−</span>
          <input className="grow" type="range" min="1" max="3" step="0.05" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
          <span className="small">+</span>
        </div>

        <div className="modal-footer">
          <button className="btn outline" onClick={onCancel}>Cancel</button>
          <button className="btn primary" onClick={handleSave}>Save Photo</button>
        </div>
      </div>
    </div>
  );
}
