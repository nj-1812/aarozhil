import { Router } from 'express';

const router = Router();

router.post('/generate-promotional-video', async (req, res) => {
  const { businessName, venture, productTitle, offerText } = req.body;

  res.json({
    success: true,
    videoJob: {
      id: `job-${Date.now()}`,
      status: 'completed',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
      businessName,
      venture,
      title: `${productTitle || 'Exclusive Offer'} - ${businessName}`,
      offerText: offerText || 'Special discount available for limited time!',
    },
  });
});

export default router;
