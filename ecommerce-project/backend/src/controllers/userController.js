const User = require('../models/User');
const Address = require('../models/Address');

const userController = {
  getProfile: async (req, res, next) => {
    try {
      const user = await User.findByPk(req.user.id, {
        attributes: { exclude: ['password'] }
      });
      return res.json(user);
    } catch (error) {
      next(error);
    }
  },

  updateProfile: async (req, res, next) => {
    try {
      const { name, phone } = req.body;
      const user = await User.findByPk(req.user.id);

      if (name) user.name = name;
      if (phone !== undefined) user.phone = phone;

      await user.save();

      return res.json({
        message: 'Profile updated successfully.',
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role }
      });
    } catch (error) {
      next(error);
    }
  },

  getAddresses: async (req, res, next) => {
    try {
      const addresses = await Address.findAll({ where: { userId: req.user.id } });
      return res.json(addresses);
    } catch (error) {
      next(error);
    }
  },

  addAddress: async (req, res, next) => {
    try {
      const { addressLine1, addressLine2, city, state, postalCode, country, addressType, isDefault } = req.body;

      if (!addressLine1 || !city || !state || !postalCode || !country) {
        return res.status(400).json({ error: 'Missing required address fields.' });
      }

      if (isDefault) {
        await Address.update({ isDefault: false }, { where: { userId: req.user.id } });
      }

      const address = await Address.create({
        userId: req.user.id,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        country,
        addressType: addressType || 'shipping',
        isDefault: !!isDefault
      });

      return res.status(201).json({ message: 'Address added successfully.', address });
    } catch (error) {
      next(error);
    }
  },

  updateAddress: async (req, res, next) => {
    try {
      const { id } = req.params;
      const address = await Address.findOne({ where: { id, userId: req.user.id } });

      if (!address) {
        return res.status(404).json({ error: 'Address not found.' });
      }

      const { addressLine1, addressLine2, city, state, postalCode, country, addressType, isDefault } = req.body;

      if (isDefault) {
        await Address.update({ isDefault: false }, { where: { userId: req.user.id } });
      }

      if (addressLine1) address.addressLine1 = addressLine1;
      if (addressLine2 !== undefined) address.addressLine2 = addressLine2;
      if (city) address.city = city;
      if (state) address.state = state;
      if (postalCode) address.postalCode = postalCode;
      if (country) address.country = country;
      if (addressType) address.addressType = addressType;
      if (isDefault !== undefined) address.isDefault = isDefault;

      await address.save();

      return res.json({ message: 'Address updated successfully.', address });
    } catch (error) {
      next(error);
    }
  },

  deleteAddress: async (req, res, next) => {
    try {
      const { id } = req.params;
      const address = await Address.findOne({ where: { id, userId: req.user.id } });

      if (!address) {
        return res.status(404).json({ error: 'Address not found.' });
      }

      await address.destroy();
      return res.json({ message: 'Address deleted successfully.' });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = userController;
