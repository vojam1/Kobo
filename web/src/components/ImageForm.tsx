import React, { useState, useEffect, type ChangeEvent } from "react";
import api from "../lib/axios.ts";
import "./ImageForm.css";
import placeholderImage from "../assets/image.png";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

const ImageForm = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [ocrText, setOcrText] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const target = event.currentTarget;
    const formData = new FormData(target);

    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    try {
      const response = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setOcrText(response.data.text);
    } catch (e) {
      const err = e as AxiosError;
      const status = err.response?.status;

      if (status === 429) {
        setError("Rate limit reached. Please wait.");
        toast.error("Rate limit reached. Please wait.");
      } else {
        setError("Something went wrong. Please try again.");
        toast.error("Something went wrong. Please try again.");
      }
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(objectUrl);

    // Clean up memory when the component unmounts or image changes
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImage]);

  return (
    <div className="submitContainer">
      <section className="submitSection">
        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="imageForm"
        >
          <input type="file" accept="image/*" onChange={handleChange} />
          <button type="submit" disabled={loading || !selectedImage}>
            {loading ? "Processing..." : "Extract Text"}
          </button>
        </form>

        <img
          src={previewUrl || placeholderImage}
          alt="Selected upload"
          style={{ maxWidth: "300px", borderRadius: "8px" }}
          className="imagePreview"
        />
      </section>

      <div className="textArea" style={{ whiteSpace: "pre-wrap" }}>
        {ocrText || error || "Submit image..."}
      </div>
    </div>
  );
};

export default ImageForm;
