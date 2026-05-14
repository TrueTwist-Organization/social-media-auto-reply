import express from 'express';

const router = express.Router();

let mockShop = {
  businessName: "Our Store",
  ownerName: "Owner",
  category: "Retail",
  pricingDetails: "Contact for price",
  openingHours: "9 AM - 6 PM",
  discount: "10%"
};

// Save Shop Settings
router.post('/', async (req, res) => {
  try {
    const { businessName, ownerName, category, pricingDetails, openingHours, discount } = req.body;

    mockShop = {
      businessName,
      ownerName,
      category,
      pricingDetails,
      openingHours,
      discount
    };

    res.status(200).json({ message: "Settings saved successfully", shop: mockShop });
  } catch (error) {
    console.error("Error saving settings:", error);
    res.status(500).json({ error: "Failed to save settings" });
  }
});

// Get Shop Settings
router.get('/', async (req, res) => {
  try {
    res.status(200).json(mockShop);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch settings" });
  }
});

export const getShopContext = () => mockShop;

export default router;
