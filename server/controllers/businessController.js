import { validationResult } from 'express-validator';
import { Business, User } from '../models/index.js';

export const getBusinesses = async (req, res) => {
  try {
    const businesses = await Business.findAll({
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      order: [['createdAt', 'DESC']],
    });

    res.json({ success: true, data: businesses, count: businesses.length });
  } catch (error) {
    console.error('Get businesses error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch businesses', error: error.message });
  }
};

export const getBusinessById = async (req, res) => {
  try {
    const { id } = req.params;
    const business = await Business.findByPk(id, {
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    res.json({ success: true, data: business });
  } catch (error) {
    console.error('Get business error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch business', error: error.message });
  }
};

export const createBusiness = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, description, category, offer, contact, address, imageUrl } = req.body;
    const business = await Business.create({
      userId: req.user.id,
      name,
      description,
      category,
      offer,
      contact,
      address,
      imageUrl,
    });

    const populated = await Business.findByPk(business.id, {
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    res.status(201).json({ success: true, message: 'Business created successfully', data: populated });
  } catch (error) {
    console.error('Create business error:', error);
    res.status(500).json({ success: false, message: 'Failed to create business', error: error.message });
  }
};

export const updateBusiness = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { id } = req.params;
    const business = await Business.findByPk(id);

    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    if (req.user.role !== 'admin' && business.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized to update this business' });
    }

    const { name, description, category, offer, contact, address, imageUrl } = req.body;
    await business.update({
      name: name || business.name,
      description: description !== undefined ? description : business.description,
      category: category !== undefined ? category : business.category,
      offer: offer !== undefined ? offer : business.offer,
      contact: contact !== undefined ? contact : business.contact,
      address: address !== undefined ? address : business.address,
      imageUrl: imageUrl !== undefined ? imageUrl : business.imageUrl,
    });

    const updated = await Business.findByPk(id, {
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    res.json({ success: true, message: 'Business updated successfully', data: updated });
  } catch (error) {
    console.error('Update business error:', error);
    res.status(500).json({ success: false, message: 'Failed to update business', error: error.message });
  }
};

export const deleteBusiness = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized: Only admins can delete businesses' });
    }

    const business = await Business.findByPk(id);
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    await business.destroy();
    res.json({ success: true, message: 'Business deleted successfully' });
  } catch (error) {
    console.error('Delete business error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete business', error: error.message });
  }
};
