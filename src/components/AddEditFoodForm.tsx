import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Edit, Upload, Image } from 'lucide-react';
import { FoodItem } from '../types';

interface AddEditFoodFormProps {
  item?: FoodItem | null;
  onSave: (item: Omit<FoodItem, 'id'>) => void;
  onClose: () => void;
  isOpen: boolean;
}

const AddEditFoodForm: React.FC<AddEditFoodFormProps> = ({ item, onSave, onClose, isOpen }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    image: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        price: item.price,
        image: item.image,
      });
      setImagePreview(item.image);
      setImageFile(null);
    } else {
      setFormData({
        name: '',
        price: 0,
        image: '',
      });
      setImagePreview('');
      setImageFile(null);
    }
  }, [item]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        setFormData({ ...formData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (url: string) => {
    setFormData({ ...formData, image: url });
    setImagePreview(url);
    setImageFile(null);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      isCustom: true,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            {item ? <Edit className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            {item ? 'Edit Food Item' : 'Add New Food Item'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Food Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              placeholder="Enter food name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              placeholder="Enter price"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Food Image (Optional)
            </label>
            
            {/* Image Upload Options */}
            <div className="space-y-4">
              {/* Upload from device */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Upload from Device
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Choose Image
                  </label>
                  {imageFile && (
                    <span className="text-sm text-gray-600">{imageFile.name}</span>
                  )}
                </div>
              </div>

              {/* OR divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="text-xs text-gray-500 bg-white px-2">OR</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {/* URL input */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Use Image URL
                </label>
                <input
                  type="url"
                  value={imageFile ? '' : formData.image}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  placeholder="https://example.com/image.jpg"
                  disabled={!!imageFile}
                />
              </div>
            </div>

            {/* Image Preview */}
            {imagePreview && (
              <div className="mt-3">
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Preview
                </label>
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-32 object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
            
            {!imagePreview && (
              <div className="mt-3 p-8 border-2 border-dashed border-gray-200 rounded-lg text-center">
                <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No image selected</p>
                <p className="text-xs text-gray-400">Upload an image or provide a URL</p>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              {item ? 'Update' : 'Add'} Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditFoodForm;