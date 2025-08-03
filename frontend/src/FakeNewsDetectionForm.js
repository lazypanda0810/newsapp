import React, { useState } from "react";

const initialState = {
  headline: "",
  source: "",
  sourceOther: "",
  content: "",
  checkType: "",
  dateSeen: "",
  comments: "",
};

const sourceOptions = [
  "WhatsApp Forward",
  "Facebook Post",
  "Twitter/X Post",
  "News Website",
  "TV News",
  "Friend/Relative",
  "Other",
];

const checkOptions = [
  "Is it real or fake?",
  "Is it misleading or taken out of context?",
  "Is it factually accurate?",
  "Does it contain emotional or political bias?",
  "Just give me a general opinion",
];

export default function FakeNewsDetectionForm({ onSubmit }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.content.trim()) {
      alert("Please paste the full content for analysis.");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-4 bg-white rounded shadow">
      {/* 1. Headline */}
      <label className="block mb-2 font-semibold">
        📰 Headline or Title (optional)
        <input
          type="text"
          name="headline"
          value={form.headline}
          onChange={handleChange}
          className="w-full border rounded p-2 mt-1"
          placeholder="e.g. Government to ban all online classes in India from next month."
        />
      </label>

      {/* 2. Source */}
      <label className="block mb-2 font-semibold">
        🌐 Where did you find this news or claim?
        <select
          name="source"
          value={form.source}
          onChange={handleChange}
          className="w-full border rounded p-2 mt-1"
        >
          <option value="">Select source</option>
          {sourceOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </label>
      {form.source === "Other" && (
        <input
          type="text"
          name="sourceOther"
          value={form.sourceOther}
          onChange={handleChange}
          className="w-full border rounded p-2 mb-2"
          placeholder="Please specify"
        />
      )}

      {/* 3. Full Content */}
      <label className="block mb-2 font-semibold">
        📄 Full Content (required)
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          className="w-full border rounded p-2 mt-1"
          rows={6}
          required
          placeholder="Paste the full article, message, tweet, or statement here..."
        />
      </label>

      {/* 4. What to check */}
      <label className="block mb-2 font-semibold">
        🎯 What do you want to check about this news?
        <select
          name="checkType"
          value={form.checkType}
          onChange={handleChange}
          className="w-full border rounded p-2 mt-1"
        >
          <option value="">Select</option>
          {checkOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </label>

      {/* 5. Date Seen */}
      <label className="block mb-2 font-semibold">
        ⏰ When did you receive or see this news? (optional)
        <input
          type="date"
          name="dateSeen"
          value={form.dateSeen}
          onChange={handleChange}
          className="w-full border rounded p-2 mt-1"
        />
      </label>

      {/* 6. Additional Comments */}
      <label className="block mb-2 font-semibold">
        🗒️ Any additional comments or context? (optional)
        <textarea
          name="comments"
          value={form.comments}
          onChange={handleChange}
          className="w-full border rounded p-2 mt-1"
          rows={2}
          placeholder="e.g. It was being shared a lot on groups after the election results."
        />
      </label>

      <button
        type="submit"
        className="mt-4 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
      >
        Analyze News
      </button>
    </form>
  );
}
