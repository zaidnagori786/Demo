import { useState } from 'react';

export default function UploadFiles() {
  const [files, setFiles] = useState([]);

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files).map(f => ({
      name: f.name,
      status: 'Uploading'
    }));
    setFiles(selected);

    // Simulate upload
    selected.forEach(file => {
      setTimeout(() => {
        setFiles(prev => prev.map(f => 
          f.name === file.name 
            ? { ...f, status: 'Success' } 
            : f
        ));
      }, 2000); 
    });
  };

  return (
    <div className="p-4 border rounded max-w-md">
      <input type="file" multiple onChange={handleFiles} className="border p-2 rounded w-full" />

      <ul className="mt-2 space-y-1">
        {files.map((f, idx) => (
          <li key={idx} className="flex justify-between border-b px-2 py-1">
            <span>{f.name}</span>
            <span className={`px-2 py-0.5 rounded text-white text-sm ${f.status === 'Uploading' ? 'bg-gray-500' : 'bg-green-600'}`}>
              {f.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
