// Mock disease data - replace this function body with a real fetch() call to your Flask/Django API
const MOCK_RESULTS = [
  {
    disease: 'Tomato Late Blight',
    plant: 'Tomato',
    confidence: 92,
    remedy:
      'Apply copper-based fungicides every 7–10 days. Remove and destroy infected plant parts. Ensure good air circulation by proper spacing. Avoid overhead irrigation.',
    tip: '💡 Tip: Plant resistant tomato varieties and rotate crops annually to prevent recurrence of Late Blight.',
  },
  {
    disease: 'Corn Gray Leaf Spot',
    plant: 'Corn',
    confidence: 87,
    remedy:
      'Apply foliar fungicides containing azoxystrobin or pyraclostrobin. Plow debris after harvest to reduce inoculum. Use resistant hybrids in future planting.',
    tip: '💡 Tip: Improve field drainage and avoid planting in low-lying areas prone to prolonged leaf wetness.',
  },
  {
    disease: 'Healthy',
    plant: 'Apple',
    confidence: 98,
    remedy: 'No treatment needed! Your plant appears perfectly healthy.',
    tip: '💡 Tip: Continue regular monitoring, adequate watering, and balanced fertilization to maintain plant health.',
  },
  {
    disease: 'Potato Early Blight',
    plant: 'Potato',
    confidence: 83,
    remedy:
      'Apply mancozeb or chlorothalonil fungicides. Remove heavily infected leaves. Ensure proper nutrient balance — nitrogen deficiency worsens blight.',
    tip: '💡 Tip: Practice crop rotation with non-solanaceous crops to break the Early Blight disease cycle.',
  },
];

/**
 * Simulates an API call to the disease detection backend.
 * Replace this with a real fetch to your Flask/Django endpoint:
 *
 * const formData = new FormData();
 * formData.append('image', file);
 * const response = await fetch('http://localhost:5000/predict', { method: 'POST', body: formData });
 * return await response.json();
 */
export async function analyzeImage(imageFile) {
  // Simulate network delay (1.5 – 2.5s)
  const delay = 1500 + Math.random() * 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Return a random mock result
  const result = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
  return result;
}
