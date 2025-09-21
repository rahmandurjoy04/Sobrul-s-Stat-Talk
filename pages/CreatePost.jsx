import axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";

function BlogForm() {
    const [title, setTitle] = useState("");
    const [mainText, setMainText] = useState("");
    const [sections, setSections] = useState([{ subheading: "", content: "" }]);
    const [image, setImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const imgbbApiKey = "bb1dc153917e9642d861cfff417a2185";

    const handleSectionChange = (index, field, value) => {
        const updatedSections = [...sections];
        updatedSections[index][field] = value;
        setSections(updatedSections);
    };

    const addSection = () => {
        setSections([...sections, { subheading: "", content: "" }]);
    };

    const removeSection = (index) => {
        const updatedSections = sections.filter((_, i) => i !== index);
        setSections(updatedSections);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        let uploadedImageUrl = "";

        // 🔹 If an image is selected, upload to ImgBB first
        if (image) {
            const formData = new FormData();
            formData.append("image", image);

            try {
                const res = await axios.post(
                    `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
                    formData
                );
                uploadedImageUrl = res.data.data.url;
            } catch (err) {
                console.error("ImgBB Upload Error:", err);
                alert("Image upload failed, submitting without image.");
            }
        }

        // 🔹 Construct blog post data
        const blogPost = {
            title,
            mainText,
            imageUrl: uploadedImageUrl, // ImgBB link (empty if no image)
            sections,
        };

        // 🔹 Send to your backend
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/posts/create`, blogPost);
            
            if (response.data.postId) {
                Swal.fire({
                    title: 'Success!',
                    text: 'Blog submitted successfully!',
                    icon: 'success',
                    confirmButtonText: 'OK'
                });
            }
        } catch (err) {
            console.error("Backend Error:", err);
            alert("Error submitting blog");
        }

        setSubmitting(false);
    };


    return (
        <div className="max-w-3xl my-8 min-w-sm mx-auto p-6 bg-white shadow-lg rounded-xl">
            <h2 className="text-3xl text-center font-bold mb-4">Create Post</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload (Preview only) */}
                <div>
                    <label className="block text-lg font-semibold mb-1">Upload Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files[0];
                            setImage(file);
                            if (file) {
                                setPreviewUrl(URL.createObjectURL(file));
                            }
                        }}
                        className="mb-2 border border-gray-300 p-2 rounded-lg"
                    />
                    {previewUrl && (
                        <div className="mt-3">
                            <p className="text-blue-600 font-semibold">Preview:</p>
                            <img
                                src={previewUrl}
                                alt="Preview"
                                className="w-48 rounded-lg mt-2 border shadow"
                            />
                        </div>
                    )}
                </div>
                {/* Major Heading */}
                <div>
                    <label className="block text-lg font-semibold mb-1">Main Heading</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        placeholder="Enter main heading"
                        required
                    />
                </div>

                {/* Main Text */}
                <div>
                    <label className="block text-lg font-semibold mb-1">Main Text</label>
                    <textarea
                        value={mainText}
                        onChange={(e) => setMainText(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 h-28"
                        placeholder="Write your main content..."
                        required
                    />
                </div>

                {/* Dynamic Sections */}
                <div>
                    <h3 className="text-xl font-semibold mb-2">Sections</h3>
                    {sections.map((section, index) => (
                        <div key={index} className="border p-4 mb-4 rounded-lg bg-gray-50">
                            <input
                                type="text"
                                value={section.subheading}
                                onChange={(e) =>
                                    handleSectionChange(index, "subheading", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
                                placeholder="Subheading"
                                required
                            />
                            <textarea
                                value={section.content}
                                onChange={(e) =>
                                    handleSectionChange(index, "content", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
                                placeholder="Section content..."
                                required
                            />
                            {sections.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeSection(index)}
                                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                                >
                                    Remove Section
                                </button>
                            )}
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addSection}
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600"
                    >
                        + Add Section
                    </button>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg shadow hover:bg-green-600 disabled:opacity-50"
                >
                    {submitting ? "Submitting..." : "Submit Blog"}
                </button>
            </form>
        </div>
    );
}

export default BlogForm;
