const Category = require('../models/Category');

const categoryController = {
  getCategories: async (req, res, next) => {
    try {
      const categories = await Category.findAll({
        where: { parentId: null },
        include: [{ model: Category, as: 'subcategories' }],
      });
      return res.json(categories);
    } catch (error) {
      next(error);
    }
  },

  getCategoryBySlug: async (req, res, next) => {
    try {
      const category = await Category.findOne({
        where: { slug: req.params.slug },
        include: [{ model: Category, as: 'subcategories' }],
      });

      if (!category) {
        return res.status(404).json({ error: 'Category not found.' });
      }

      return res.json(category);
    } catch (error) {
      next(error);
    }
  },

  createCategory: async (req, res, next) => {
    try {
      const { name, description, slug, parentId } = req.body;

      if (!name || !slug) {
        return res.status(400).json({ error: 'Name and slug are required.' });
      }

      const existing = await Category.findOne({ where: { slug } });
      if (existing) {
        return res.status(400).json({ error: 'Category with this slug already exists.' });
      }

      const category = await Category.create({
        name,
        description,
        slug,
        parentId: parentId || null
      });

      return res.status(201).json({ message: 'Category created successfully.', category });
    } catch (error) {
      next(error);
    }
  },

  updateCategory: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name, description, slug, parentId } = req.body;

      const category = await Category.findByPk(id);
      if (!category) {
        return res.status(404).json({ error: 'Category not found.' });
      }

      if (name) category.name = name;
      if (description !== undefined) category.description = description;
      if (slug) category.slug = slug;
      if (parentId !== undefined) category.parentId = parentId;

      await category.save();

      return res.json({ message: 'Category updated successfully.', category });
    } catch (error) {
      next(error);
    }
  },

  deleteCategory: async (req, res, next) => {
    try {
      const { id } = req.params;
      const category = await Category.findByPk(id);

      if (!category) {
        return res.status(404).json({ error: 'Category not found.' });
      }

      await category.destroy();
      return res.json({ message: 'Category deleted successfully.' });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = categoryController;
