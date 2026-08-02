import { Router } from 'express';

const router = Router();

router.get('/trends', (req, res) => {
  res.json({
    success: true,
    trends: [
      { category: 'Silk Sarees', trendingColors: ['Royal Blue', 'Magenta'], demandMultiplier: 4.2 },
      { category: 'Kurta Sets', trendingColors: ['Emerald Green', 'Pastel Pink'], demandMultiplier: 3.1 },
    ],
  });
});

router.post('/garment-analysis', (req, res) => {
  const { imageBase64 } = req.body;
  res.json({
    success: true,
    analysis: {
      garmentType: 'Handloom Saree',
      fabric: 'Chanderi Silk',
      pattern: 'Zari Border',
      estimatedPrice: '₹3,500',
    },
  });
});

export default router;
