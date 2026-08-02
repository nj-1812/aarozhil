import { Router } from 'express';

const router = Router();

router.get('/spoilage-alerts', (req, res) => {
  res.json({
    success: true,
    alerts: [
      { id: 'g-1', item: 'Fresh Alphonso Mangoes', qty: '24 kg', expiryDays: 3, riskLevel: 'HIGH', discountSuggested: 25 },
      { id: 'g-2', item: 'Organic Milk Packets', qty: '18 units', expiryDays: 1, riskLevel: 'CRITICAL', discountSuggested: 40 },
    ],
  });
});

router.post('/auto-discount', (req, res) => {
  const { itemId, discountPercent } = req.body;
  res.json({
    success: true,
    message: `Applied ${discountPercent}% clearance discount for item ${itemId}`,
  });
});

export default router;
