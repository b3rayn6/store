import { supabase } from './supabaseClient';

// Obtener todos los productos
export const getAllProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

// Obtener productos destacados
export const getFeaturedProducts = async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
};

// Obtener productos por categoría
export const getProductsByCategory = async (category) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error(`Error fetching products by category ${category}:`, error);
    return [];
  }
};

// Crear un nuevo producto
export const createProduct = async (productData) => {
  try {
    // Insertar el producto en la base de datos
    const { data, error } = await supabase
      .from('products')
      .insert([{
        name: productData.name,
        description: productData.description,
        category: productData.category,
        image: productData.image || 'https://via.placeholder.com/400x400?text=No+Image',
        inStock: productData.inStock,
        featured: productData.featured,
        specifications: productData.specifications || [],
        stock: productData.stock || 0,
        colors: productData.colors || [],
        onOffer: productData.onOffer || false
      }])
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
};

// Actualizar un producto existente
export const updateProduct = async (id, productData) => {
  try {
    // Actualizar el producto en la base de datos
    const { data, error } = await supabase
      .from('products')
      .update({
        name: productData.name,
        description: productData.description,
        category: productData.category,
        image: productData.image,
        inStock: productData.inStock,
        featured: productData.featured,
        specifications: productData.specifications || [],
        stock: productData.stock || 0,
        colors: productData.colors || [],
        onOffer: productData.onOffer || false,
        updated_at: new Date()
      })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error(`Error updating product with id ${id}:`, error);
    throw error;
  }
};

// Eliminar un producto
export const deleteProduct = async (id) => {
  try {
    // Eliminar el producto de la base de datos
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  } catch (error) {
    console.error(`Error deleting product with id ${id}:`, error);
    throw error;
  }
};