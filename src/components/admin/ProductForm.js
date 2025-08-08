import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Trash2, Save, Image } from 'lucide-react';
import { categories } from '../../mock/categories';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'smartphones',
    image: '', // Ahora es una URL
    description: '',
    inStock: true,
    featured: false,
    stock: 0,
    colors: [],
    onOffer: false,
    specifications: [{ key: '', value: '' }]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Si estamos editando, cargar los datos del producto
  useEffect(() => {
    if (product) {
      setFormData({
        ...product,
        // Asegurarse de que hay al menos una especificación
        specifications: product.specifications && product.specifications.length > 0 
          ? product.specifications 
          : [{ key: '', value: '' }],
        colors: product.colors || []
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSpecificationChange = (index, field, value) => {
    const updatedSpecs = [...formData.specifications];
    updatedSpecs[index] = { ...updatedSpecs[index], [field]: value };
    setFormData({ ...formData, specifications: updatedSpecs });
  };

  const addSpecification = () => {
    setFormData({
      ...formData,
      specifications: [...formData.specifications, { key: '', value: '' }]
    });
  };

  const removeSpecification = (index) => {
    const updatedSpecs = formData.specifications.filter((_, i) => i !== index);
    setFormData({ ...formData, specifications: updatedSpecs });
  };

  const handleColorChange = (e) => {
    const { value } = e.target;
    setFormData(prev => ({
      ...prev,
      colors: value.split(',').map(color => color.trim()).filter(color => color !== '')
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validar que los campos requeridos estén completos
    if (!formData.name || !formData.description || !formData.image) {
      setError('Por favor completa todos los campos requeridos (Nombre, Descripción, URL de Imagen)');
      return;
    }
    
    // Filtrar especificaciones vacías
    const filteredSpecs = formData.specifications.filter(
      spec => spec.key.trim() !== '' && spec.value.trim() !== ''
    );
    
    setIsSubmitting(true);
    setError('');
    
    try {
      // Preparar datos para enviar
      const processedData = {
        ...formData,
        specifications: filteredSpecs
      };
      
      await onSubmit(processedData);
    } catch (err) {
      console.error('Error al guardar el producto:', err);
      setError('Ocurrió un error al guardar el producto. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          {product ? 'Editar Producto' : 'Añadir Nuevo Producto'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-500"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {error && (
        <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Información básica */}
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del Producto *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ej: iPhone 15 Pro Max"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Categoría *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.filter(cat => cat.id !== 'all').map(category => (
                <option key={category.id} value={category.id}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              URL de la Imagen *
            </label>
            <input
              type="url" // Cambiado a tipo 'url' para validación básica
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="https://ejemplo.com/imagen.jpg"
            />
            <p className="mt-1 text-xs text-gray-500">
              Ingresa la URL completa de la imagen del producto.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="inStock"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="inStock" className="ml-2 block text-sm text-gray-700">
                En Stock
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="featured"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                Destacado
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="onOffer"
                name="onOffer"
                checked={formData.onOffer}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="onOffer" className="ml-2 block text-sm text-gray-700">
                En Oferta
              </label>
            </div>
          </div>
        </div>

        {/* Descripción y vista previa */}
        <div className="space-y-4">
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Descripción *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Describe el producto..."
            ></textarea>
          </div>

          {/* Vista previa de la imagen */}
          {formData.image ? (
            <div className="mt-4">
              <p className="block text-sm font-medium text-gray-700 mb-2">Vista previa</p>
              <div className="border border-gray-300 rounded-lg overflow-hidden bg-gray-100 h-48 flex items-center justify-center relative">
                <img 
                  src={formData.image} 
                  alt="Vista previa" 
                  className="max-h-full max-w-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/400x400?text=Error+de+imagen';
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="mt-4 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center h-48 flex flex-col items-center justify-center">
              <Image className="h-10 w-10 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">
                Ingresa una URL de imagen para ver la vista previa
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Stock y Colores */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
            Unidades en Stock
          </label>
          <input
            type="number"
            id="stock"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            min="0"
            className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
            placeholder="Ej: 100"
          />
          <p className="mt-1 text-xs text-gray-500">
            Cantidad de unidades disponibles de este producto.
          </p>
        </div>
        <div>
          <label htmlFor="colors" className="block text-sm font-medium text-gray-700 mb-1">
            Colores Disponibles (separados por coma)
          </label>
          <input
            type="text"
            id="colors"
            name="colors"
            value={formData.colors.join(', ')}
            onChange={handleColorChange}
            className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
            placeholder="Ej: Negro, Blanco, Azul"
          />
          <p className="mt-1 text-xs text-gray-500">
            Lista de colores disponibles para este producto.
          </p>
        </div>
      </div>

      {/* Especificaciones */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Especificaciones</h3>
          <motion.button
            type="button"
            onClick={addSpecification}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="mr-1 h-4 w-4" />
            Añadir
          </motion.button>
        </div>

        <div className="space-y-3">
          {formData.specifications.map((spec, index) => (
            <div key={index} className="flex gap-3 items-start">
              <div className="flex-1">
                <input
                  type="text"
                  value={spec.key}
                  onChange={(e) => handleSpecificationChange(index, 'key', e.target.value)}
                  className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Característica (ej: Pantalla)"
                />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={spec.value}
                  onChange={(e) => handleSpecificationChange(index, 'value', e.target.value)}
                  className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Valor (ej: 6.7 pulgadas)"
                />
              </div>
              <motion.button
                type="button"
                onClick={() => removeSpecification(index)}
                className="p-2 text-red-600 hover:text-red-800"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                disabled={formData.specifications.length <= 1}
              >
                <Trash2 className="h-5 w-5" />
              </motion.button>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Agrega las especificaciones técnicas del producto para que los clientes conozcan todos los detalles.
        </p>
      </div>

      {/* Botones de acción */}
      <div className="mt-8 flex justify-end gap-3">
        <motion.button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-70"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Cancelar
        </motion.button>
        <motion.button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 flex items-center disabled:opacity-70"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Guardando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-5 w-5" />
              {product ? 'Guardar Cambios' : 'Crear Producto'}
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
};

export default ProductForm;