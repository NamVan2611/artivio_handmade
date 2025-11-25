"use client";
import { useState } from 'react';

export default function CustomRequestForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [desiredCompletionTime, setDesiredCompletionTime] = useState('');
  const [budget, setBudget] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      // For now, we'll use a URL. In production, you'd upload to a server
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ 
      productName, 
      description, 
      imageUrl, 
      desiredCompletionTime, 
      budget: parseFloat(budget) 
    });
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <span className="flex items-center gap-2">
            <span>📝</span> Requested Product Name *
          </span>
        </label>
        <input 
          className="input-clean" 
          placeholder="e.g., Custom Wooden Photo Frame"
          value={productName} 
          onChange={e => setProductName(e.target.value)} 
          required 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <span className="flex items-center gap-2">
            <span>📄</span> Detailed Description *
          </span>
        </label>
        <textarea 
          className="input-clean" 
          rows={8} 
          placeholder="Describe your custom handmade item in detail. Include: size, material preference, color scheme, special features, quantity, etc."
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          required 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <span className="flex items-center gap-2">
            <span>🖼️</span> Illustrative Image (Optional)
          </span>
        </label>
        <input 
          type="file"
          accept="image/*"
          className="input-clean" 
          onChange={handleImageChange}
        />
        <p className="text-xs text-gray-500 mt-1">Upload an image that shows your desired style or design</p>
        {imagePreview && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <img 
              src={imagePreview} 
              alt="Preview" 
              className="max-w-full h-auto rounded max-h-64"
            />
          </div>
        )}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <span className="flex items-center gap-2">
            <span>📅</span> Desired Completion Time *
          </span>
        </label>
        <input 
          type="date"
          className="input-clean" 
          value={desiredCompletionTime} 
          onChange={e => setDesiredCompletionTime(e.target.value)} 
          min={new Date().toISOString().split('T')[0]}
          required 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <span className="flex items-center gap-2">
            <span>💰</span> Budget (VND) *
          </span>
        </label>
        <input 
          type="number"
          className="input-clean" 
          placeholder="e.g., 500000"
          value={budget} 
          onChange={e => setBudget(e.target.value)} 
          min="0"
          step="1000"
          required 
        />
        <p className="text-xs text-gray-500 mt-1">Enter your budget in Vietnamese Dong (VND)</p>
      </div>
      
      <button className="btn-primary w-full py-3 text-base" type="submit">
        📤 Send Request
      </button>
    </form>
  );
}





